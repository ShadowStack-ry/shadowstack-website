// Receives /4-orgs booking and call requests and records them in Attio:
//   1. company (matched by email domain, skipped for free-mail domains)
//   2. person (matched by email), linked to the company
//      — new people start at Outreach stage "In conversation"
//   3. a note on the person with the full request
//   4. an email notification to us (see sendLeadEmail)
//   5. a Slack message (see sendLeadSlack)
//
// Env: ATTIO_API_KEY — Attio access token: object configuration read,
//      records and notes read-write. RESEND_API_KEY etc. — see sendLeadEmail.
// SLACK_WEBHOOK_URL — see sendLeadSlack.
// The request succeeds if at least one channel worked.

const ATTIO = "https://api.attio.com/v2";

const FREE_MAIL = new Set([
  "gmail.com", "googlemail.com", "outlook.com", "hotmail.com", "live.com",
  "yahoo.com", "icloud.com", "me.com", "proton.me", "protonmail.com",
  "gmx.com", "aol.com", "yandex.com", "mail.ru", "suomi24.fi",
]);

type Lead = {
  name: string;
  email: string;
  organization: string;
  role?: string;
  audience?: string;
  package?: string;
  participants?: string;
  language?: string;
  message?: string;
  requestType: "workshop" | "call";
  slot?: string;
  website?: string; // honeypot
};

const str = (v: unknown, max = 500) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

async function attio(path: string, init: RequestInit) {
  const res = await fetch(`${ATTIO}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${process.env.ATTIO_API_KEY}`,
      "Content-Type": "application/json",
      ...init.headers,
    },
  });
  if (!res.ok) {
    throw new Error(`Attio ${init.method} ${path} → ${res.status}: ${await res.text()}`);
  }
  return res.json();
}

export async function POST(request: Request) {
  let raw: Record<string, unknown>;
  try {
    raw = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const lead: Lead = {
    name: str(raw.name, 120),
    email: str(raw.email, 200).toLowerCase(),
    organization: str(raw.organization, 160),
    role: str(raw.role, 120),
    audience: str(raw.audience, 80),
    package: str(raw.package, 80),
    participants: str(raw.participants, 10),
    language: str(raw.language, 20),
    message: str(raw.message, 3000),
    requestType: raw.requestType === "call" ? "call" : "workshop",
    slot: str(raw.slot, 40),
    website: str(raw.website, 200),
  };

  // Bots fill the hidden field; pretend it worked.
  if (lead.website) return Response.json({ ok: true });

  if (!lead.name || !lead.organization || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) {
    return Response.json(
      { error: "Please fill in your name, organization and a valid email." },
      { status: 400 },
    );
  }
  if (lead.requestType === "workshop" && !lead.slot) {
    return Response.json({ error: "Please pick a date and time." }, { status: 400 });
  }

  const attioOn = Boolean(process.env.ATTIO_API_KEY);
  const emailOn = Boolean(process.env.RESEND_API_KEY);
  const slackOn = Boolean(process.env.SLACK_WEBHOOK_URL);
  if (!attioOn && !emailOn && !slackOn) {
    console.error("[4-orgs/lead] no channel configured (Attio, Resend, Slack)", lead);
    return Response.json(
      { error: "Booking is temporarily unavailable." },
      { status: 503 },
    );
  }

  // Attio first, so the email can link to the record — but a failure in one
  // channel never blocks the other.
  let attioResult: AttioResult = null;
  if (attioOn) {
    try {
      attioResult = { personId: await saveToAttio(lead) };
    } catch (err) {
      console.error("[4-orgs/lead] Attio", err);
      attioResult = { error: err instanceof Error ? err.message : String(err) };
    }
  }

  const [emailSent, slackSent] = await Promise.all([
    emailOn
      ? sendLeadEmail(lead, attioResult).then(
          () => true,
          (err) => (console.error("[4-orgs/lead] email", err), false),
        )
      : false,
    slackOn
      ? sendLeadSlack(lead, attioResult).then(
          () => true,
          (err) => (console.error("[4-orgs/lead] slack", err), false),
        )
      : false,
  ]);

  const attioSaved = attioResult !== null && "personId" in attioResult;
  if (!attioSaved && !emailSent && !slackSent) {
    return Response.json(
      { error: "We couldn't save your request." },
      { status: 502 },
    );
  }
  return Response.json({ ok: true });
}

function requestTitle(lead: Lead) {
  return lead.requestType === "call"
    ? `Call request — ${lead.organization}`
    : `Workshop request ${lead.slot} — ${lead.organization}`;
}

function requestLines(lead: Lead) {
  return [
    `Request: ${lead.requestType === "call" ? "Book a call" : "Book a workshop"}`,
    lead.slot && `Slot: ${lead.slot} (Helsinki time)`,
    `Name: ${lead.name}`,
    `Email: ${lead.email}`,
    `Organization: ${lead.organization}`,
    lead.role && `Role: ${lead.role}`,
    lead.audience && `Audience: ${lead.audience}`,
    lead.package && `Package: ${lead.package}`,
    lead.participants && `Participants: ${lead.participants}`,
    lead.language && `Language: ${lead.language}`,
    lead.message && `\nMessage:\n${lead.message}`,
  ].filter(Boolean) as string[];
}

async function saveToAttio(lead: Lead): Promise<string> {
  // 1. company
  const domain = lead.email.split("@")[1];
  let companyId: string | undefined;
  if (domain && !FREE_MAIL.has(domain)) {
    const company = await attio(
      "/objects/companies/records?matching_attribute=domains",
      {
        method: "PUT",
        body: JSON.stringify({
          data: { values: { domains: [{ domain }], name: lead.organization } },
        }),
      },
    );
    companyId = company.data.id.record_id;
  }

  // 2. person — only set the pipeline stage for people we don't know yet,
  //    so an existing "Won" or "Workshop proposed" isn't overwritten.
  const existing = await attio("/objects/people/records/query", {
    method: "POST",
    body: JSON.stringify({ filter: { email_addresses: lead.email }, limit: 1 }),
  });
  const isNew = existing.data.length === 0;

  const [first, ...rest] = lead.name.split(/\s+/);
  const values: Record<string, unknown> = {
    email_addresses: [lead.email],
    name: [{ first_name: first, last_name: rest.join(" "), full_name: lead.name }],
  };
  if (lead.role) values.job_title = lead.role;
  if (companyId)
    values.company = [{ target_object: "companies", target_record_id: companyId }];
  if (isNew) values.outreach_stage = "In conversation";

  const person = await attio(
    "/objects/people/records?matching_attribute=email_addresses",
    { method: "PUT", body: JSON.stringify({ data: { values } }) },
  );
  const personId: string = person.data.id.record_id;

  // 3. note with the request
  await attio("/notes", {
    method: "POST",
    body: JSON.stringify({
      data: {
        parent_object: "people",
        parent_record_id: personId,
        title: `${requestTitle(lead)} (shadowstack.sh/4-orgs)`,
        format: "plaintext",
        content: [...requestLines(lead), "\nSource: shadowstack.sh/4-orgs"].join("\n"),
      },
    }),
  });

  return personId;
}

type AttioResult = { personId: string } | { error: string } | null;

function attioUrl(personId: string) {
  return `https://app.attio.com/${process.env.ATTIO_WORKSPACE_SLUG ?? "shadowstack"}/person/${personId}/overview`;
}

function attioLine(r: AttioResult) {
  if (r === null) return "Attio: not configured";
  if ("personId" in r) return `Attio: ${attioUrl(r.personId)}`;
  return `Attio: FAILED to save — add this lead by hand.\n${r.error.slice(0, 300)}`;
}

// Lead notification in Slack via an incoming webhook.
// Env: SLACK_WEBHOOK_URL — https://hooks.slack.com/services/...
async function sendLeadSlack(lead: Lead, attioResult: AttioResult) {
  // Slack mrkdwn: escape &, <, > in user input
  const esc = (t: string) =>
    t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const fields = requestLines(lead)
    .filter((l) => !l.startsWith("\nMessage"))
    .map((l) => {
      const [k, ...v] = l.split(": ");
      return { type: "mrkdwn", text: `*${esc(k)}*\n${esc(v.join(": "))}` };
    })
    .slice(0, 10); // Slack allows max 10 fields per section

  const crm =
    attioResult !== null && "personId" in attioResult
      ? `<${attioUrl(attioResult.personId)}|Open in Attio>`
      : esc(attioLine(attioResult));

  const blocks: unknown[] = [
    {
      type: "header",
      text: { type: "plain_text", text: `New lead: ${requestTitle(lead)}`.slice(0, 150) },
    },
    { type: "section", fields },
  ];
  if (lead.message)
    blocks.push({
      type: "section",
      text: { type: "mrkdwn", text: `*Message*\n${esc(lead.message).slice(0, 2900)}` },
    });
  blocks.push({
    type: "context",
    elements: [
      { type: "mrkdwn", text: `${crm} · <mailto:${esc(lead.email)}|Reply by email> · shadowstack.sh/4-orgs` },
    ],
  });

  const res = await fetch(process.env.SLACK_WEBHOOK_URL!, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text: `New lead: ${requestTitle(lead)}`, blocks }),
  });
  if (!res.ok) throw new Error(`Slack → ${res.status}: ${await res.text()}`);
}

// Lead notification via Resend (https://resend.com).
// Env: RESEND_API_KEY (required for email)
//      LEAD_NOTIFY_TO   (default andrei@shadowstack.sh; comma-separate several)
//      LEAD_NOTIFY_FROM (default "ShadowStack website <leads@shadowstack.sh>";
//                        the domain must be verified in Resend)
async function sendLeadEmail(lead: Lead, attioResult: AttioResult) {
  const to = (process.env.LEAD_NOTIFY_TO ?? "andrei@shadowstack.sh")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const from =
    process.env.LEAD_NOTIFY_FROM ?? "ShadowStack website <leads@shadowstack.sh>";

  const crmLine = attioLine(attioResult);

  const text = [
    ...requestLines(lead),
    "",
    crmLine,
    "",
    "Reply to this email to answer the lead directly.",
  ].join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to,
      reply_to: lead.email,
      subject: `New lead: ${requestTitle(lead)}`,
      text,
    }),
  });
  if (!res.ok) {
    throw new Error(`Resend → ${res.status}: ${await res.text()}`);
  }
}
