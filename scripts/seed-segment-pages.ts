// One-off: creates the Students and Researchers segment pages (English and
// Finnish) as drafts in Sanity, copied from the Entrepreneurs pages with their
// own copy. Review and publish them in the Studio (/studio), English first.
// After that, Sanity is the source of truth: edit the pages there, not here.
//
// Run from the repo root, signed in to the Sanity CLI:
//   npx sanity exec scripts/seed-segment-pages.ts --with-user-token
// Existing drafts are left alone. Add `-- --replace` to overwrite them, or
// `-- --dry-run` to print the documents without writing anything.

import { getCliClient } from "sanity/cli";

const client = getCliClient({ apiVersion: "2025-01-01" });
const replace = process.argv.includes("--replace");
const dryRun = process.argv.includes("--dry-run");

type Lang = "en" | "fi";
type Doc = Record<string, unknown> & { _id: string; _type: string };

const BASE_SLUGS: Record<Lang, string> = {
  en: "vibe-coding-for-entrepreneurs",
  fi: "vibe-coding-yrittajille",
};

const key = (prefix: string, i: number) => `${prefix}${i + 1}`;

const needs = (items: [string, string, string][]) =>
  items.map(([title, body, example], i) => ({
    _key: key("need", i),
    _type: "need",
    title,
    body,
    example,
  }));

const faqItems = (items: [string, string][]) =>
  items.map(([question, answer], i) => ({
    _key: key("faq", i),
    _type: "faqItem",
    question,
    answer,
  }));

// Copy shared by every page in one language, reused below.
const shared = {
  en: {
    whatIs: [
      "What is vibe coding?",
      "Vibe coding means building software by describing what you want in plain language while an AI tool writes the code. AI researcher Andrej Karpathy coined the term in a post in February 2025. In our workshop we use Lovable. It is an AI app builder that turns a written description into a website or web app you can publish. You check the result and ask for changes in your own words until it works the way you want.",
    ],
    format: [
      "Can you run the workshop online or in Finnish?",
      "Yes, we run the workshop on-site or online, in English or Finnish. We are based in Joensuu, North Karelia, and can run the workshop anywhere in Finland. Sessions take place on weekdays from 15:00. Send your preferred dates through the booking form, and we reply within two working days.",
    ],
    hosts: [
      "Who runs the workshop?",
      "Andrei Potekhin and Shivansh Walia from ShadowStack run the workshop. ShadowStack is Joensuu's AI community in North Karelia, Eastern Finland. Andrei is a product designer and a co-founder of ShadowStack, and he runs its community vibe coding jams in Joensuu.",
    ],
    price: (tailored: string): [string, string] => [
      "How much does the workshop cost and what is included?",
      `One 90-minute workshop costs €1,490 + VAT for a group of 10–20 participants. If you book three workshops, for example for three groups, each costs €1,290, which makes €3,870 in total and saves €600. The price includes ${tailored}, plus prompts and resources sent afterwards.`,
    ],
  },
  fi: {
    whatIs: [
      "Mitä vibe coding eli vibekoodaus tarkoittaa?",
      "Vibe coding tarkoittaa ohjelmistojen tekemistä niin, että kerrot tavallisella kielellä, mitä haluat, ja tekoälytyökalu kirjoittaa koodin. Termin loi tekoälytutkija Andrej Karpathy julkaisussaan helmikuussa 2025. Työpajassa käytämme Lovablea. Se on tekoälytyökalu, joka tekee kirjoitetusta kuvauksesta verkkosivuston tai verkkosovelluksen, jonka voi julkaista. Tarkistat lopputuloksen ja pyydät muutoksia omin sanoin, kunnes kaikki toimii niin kuin haluat.",
    ],
    format: [
      "Voiko työpajan järjestää etänä tai englanniksi?",
      "Työpajan voi järjestää paikan päällä tai etänä, suomeksi tai englanniksi. Toimimme Pohjois-Karjalan Joensuussa ja voimme vetää työpajan missä päin Suomea tahansa. Työpajat pidetään arkipäivisin klo 15 alkaen. Kerro toivomasi päivät varauslomakkeella, niin vastaamme kahden arkipäivän kuluessa.",
    ],
    hosts: [
      "Kuka työpajan vetää?",
      "Työpajan vetävät Andrei Potekhin ja Shivansh Walia ShadowStackista. ShadowStack on Joensuun tekoälyyhteisö Pohjois-Karjalassa, Itä-Suomessa. Andrei on tuotesuunnittelija ja yksi ShadowStackin perustajista, ja hän vetää myös yhteisön vibe coding -jameja Joensuussa.",
    ],
    price: (tailored: string): [string, string] => [
      "Paljonko työpaja maksaa ja mitä hintaan sisältyy?",
      `Yksi 90 minuutin työpaja 10–20 osallistujan ryhmälle maksaa 1 490 € + alv. Jos varaat kolme työpajaa, esimerkiksi kolmelle ryhmälle, hinta on 1 290 € työpajalta eli yhteensä 3 870 €, ja säästät 600 €. Hintaan sisältyvät ${tailored} sekä jälkikäteen lähetettävät promptit ja materiaalit.`,
    ],
  },
} as const;

const formatQuestion = {
  en: {
    _key: "question3",
    _type: "selectQuestion",
    label: "Format and language",
    options: ["On-site, English", "On-site, Finnish", "Online, English", "Online, Finnish"],
  },
  fi: {
    _key: "question3",
    _type: "selectQuestion",
    label: "Toteutus ja kieli",
    options: [
      "Paikan päällä, suomeksi",
      "Paikan päällä, englanniksi",
      "Etänä, suomeksi",
      "Etänä, englanniksi",
    ],
  },
};
const countQuestion = {
  en: { _key: "question2", _type: "numberQuestion", label: "Number of participants" },
  fi: { _key: "question2", _type: "numberQuestion", label: "Osallistujamäärä" },
};
const datesQuestion = {
  en: {
    _key: "question4",
    _type: "textQuestion",
    label: "Preferred dates",
    placeholder: "e.g. a weekday in late January",
  },
  fi: {
    _key: "question4",
    _type: "textQuestion",
    label: "Toivotut päivät",
    placeholder: "esim. arkipäivä tammikuun lopulla",
  },
};

type PageCopy = {
  id: string;
  segment: string;
  slug: string;
  seo: { title: string; description: string };
  hero: { title: string; subtitle: string };
  singleNote: string;
  tailoredIncluded: string;
  problemTitle: string;
  needs: [string, string, string][];
  examplesStep: string;
  buildStep: string;
  faqTitle: string;
  faq: [string, string][];
  booking: { title: string; buildPrompt: string; firstQuestion: Record<string, unknown> };
};

const pages: Record<Lang, PageCopy[]> = {
  en: [
    {
      id: "segment-students-en",
      segment: "Students",
      slug: "vibe-coding-for-students",
      seo: {
        title: "Vibe coding workshop for students",
        description:
          "Students build and publish their own website or app with Lovable in a hands-on, 90-minute vibe coding workshop tailored to their field of study.",
      },
      hero: {
        title: "Let's teach students to build their own apps and websites with AI",
        subtitle:
          "ShadowStack runs 90-minute vibe coding workshops where students learn to build websites and web apps with Lovable, an AI app builder. Each workshop is tailored to your students' field of study.",
      },
      singleNote: "For one group of 10–20 students.",
      tailoredIncluded: "Examples built in advance for your students' field of study",
      problemTitle: "Students have ideas long before they learn to code",
      needs: [
        [
          "A portfolio that shows their work",
          "A CV says little, and a portfolio site needs skills they don't have yet.",
          "A design student publishes a portfolio site with their three best projects.",
        ],
        [
          "A prototype instead of slides",
          "Course projects end as slide decks because nobody on the team can code.",
          "A business student team builds a working version of its app idea and demos it at the final presentation.",
        ],
        [
          "A tool for their own studies",
          "Thesis interviews and sources pile up in scattered notes and spreadsheets.",
          "A thesis writer builds a simple app to log interview notes and tag themes.",
        ],
      ],
      examplesStep:
        "We show examples we built in advance for the group's field of study and explain how we made them.",
      buildStep: "Each student builds their own website, prototype or tool, and we help one by one.",
      faqTitle: "Questions about vibe coding for students",
      faq: [
        shared.en.whatIs as unknown as [string, string],
        [
          "Why should students learn vibe coding?",
          "With vibe coding, students can turn their ideas into working websites and apps during their studies, long before they could code them by hand. They can build portfolio pieces, prototypes for course projects and tools for their own studies. AI tools are becoming part of everyday work in most fields, and the workshop gives students hands-on practice with one.",
        ],
        [
          "Do students need coding experience?",
          "No, students need no coding or AI experience. They describe what they want in plain language, and Lovable writes the code. The workshop suits students in any field, from business and design to health care and forestry.",
        ],
        [
          "Who is the workshop for?",
          "Students in any field attend the workshop, and teachers, degree programmes or university services book it for their group. It fits courses at universities, universities of applied sciences and vocational schools, entrepreneurship and innovation programmes, and career services.",
        ],
        [
          "How is this different from an AI course or webinar?",
          "In the ShadowStack vibe coding workshop, students build their own project for 55 of the 90 minutes. We tailor the examples to their field of study and help each student one by one. They publish their site or app before the session ends.",
        ],
        [
          "What can students build in 90 minutes?",
          "Each student leaves with one small website or web app, published online. A design student might make a portfolio site with their best projects. A course team might build a first version of the app they have been planning and show it at their final presentation. We share next steps at the end and send prompts and resources afterwards.",
        ],
        [
          "Can the workshop be part of a course?",
          "Yes, the workshop fits into a course as one 90-minute session. It works well at the start of a project course, so students can build their prototypes themselves. For a course with several groups, or for several courses, the three-workshop package costs less per workshop.",
        ],
        shared.en.price("examples tailored to your students' field of study"),
        shared.en.format as unknown as [string, string],
        shared.en.hosts as unknown as [string, string],
        [
          "How can I join as an individual student?",
          "Ask your teacher or degree programme to book a workshop for your group. We run sessions for organizations, with 10–20 participants each. If you live near Joensuu, you can also come to a ShadowStack vibe coding jam and build alongside the community. The calendar is at lu.ma/shadowstack.",
        ],
      ],
      booking: {
        title: "Book a vibe coding workshop for your students",
        buildPrompt: "What would your students like to build?",
        firstQuestion: {
          _key: "question1",
          _type: "selectQuestion",
          label: "Level of studies",
          options: ["Vocational school", "University of applied sciences", "University", "Mixed group"],
        },
      },
    },
    {
      id: "segment-researchers-en",
      segment: "Researchers",
      slug: "vibe-coding-for-researchers",
      seo: {
        title: "Vibe coding workshop for researchers",
        description:
          "Researchers build and publish their own research tool, project website or prototype with Lovable in a hands-on, 90-minute vibe coding workshop.",
      },
      hero: {
        title: "Let's teach researchers to build their own research tools and prototypes",
        subtitle:
          "ShadowStack runs 90-minute vibe coding workshops where researchers learn to build websites and web apps with Lovable, an AI app builder. No coding experience needed. Each workshop is tailored to your group's research.",
      },
      singleNote: "For one group of 10–20 researchers.",
      tailoredIncluded: "Examples built in advance for your group's research",
      problemTitle: "Researchers know exactly what they need built, but not how to build it",
      needs: [
        [
          "A tool for collecting data",
          "Field notes and survey answers pile up in spreadsheets.",
          "A field researcher builds a simple app for logging observations from a phone.",
        ],
        [
          "A website for the project",
          "Results stay in reports and PDFs that few people outside the field read.",
          "A project team publishes a site that explains its findings with an interactive map.",
        ],
        [
          "A prototype for a spin-off idea",
          "A commercial idea from the research stays on paper without a demo.",
          "A research-to-business team builds a clickable prototype to show partners and investors.",
        ],
      ],
      examplesStep:
        "We show examples we built in advance for the group's research and explain how we made them.",
      buildStep:
        "Each researcher builds their own research tool, project website or prototype, and we help one by one.",
      faqTitle: "Questions about vibe coding for researchers",
      faq: [
        shared.en.whatIs as unknown as [string, string],
        [
          "Why should researchers learn vibe coding?",
          "With vibe coding, researchers can build the tools and prototypes their projects need without waiting for a developer. Someone with no programming background can make a working data collection app, a project website or a demo of a commercial idea. Researchers know their problem best, so building it themselves gets them closer to what they actually need.",
        ],
        [
          "Do researchers need programming experience?",
          "No, participants need no programming or AI experience. The workshop suits researchers in any field, including those who have never written code. Researchers who already use R or Python learn a faster way to put a web interface on their work.",
        ],
        [
          "Who is the workshop for?",
          "Researchers, doctoral researchers and project staff attend the workshop, and a research group, project or innovation services book it for their people. It fits universities, research institutes and research projects, including research-to-business teams preparing a spin-off.",
        ],
        [
          "How is this different from an AI course or webinar?",
          "In the ShadowStack vibe coding workshop, participants build their own project for 55 of the 90 minutes. We tailor the examples to the group's research and help each participant one by one. They publish their site or app before the session ends.",
        ],
        [
          "What can researchers build in 90 minutes?",
          "Each participant leaves with one small website or web app, published online. A project team might publish a site that presents its results. A field researcher might build a simple app for logging observations. We share next steps at the end and send prompts and resources afterwards.",
        ],
        [
          "Can we use our research data in the workshop?",
          "Use only public or made-up data in the workshop. Lovable sends your descriptions to AI models and hosts the apps it builds, so don't enter personal or confidential research data. We show how to build with sample data, so the tool is ready once your organization approves where real data can go.",
        ],
        shared.en.price("examples tailored to your group's research"),
        shared.en.format as unknown as [string, string],
        shared.en.hosts as unknown as [string, string],
        [
          "How can I join as an individual researcher?",
          "Ask your research group, project or innovation services to book a workshop for your group. We run sessions for organizations, with 10–20 participants each. If you live near Joensuu, you can also come to a ShadowStack vibe coding jam and build alongside the community. The calendar is at lu.ma/shadowstack.",
        ],
      ],
      booking: {
        title: "Book a vibe coding workshop for your research group",
        buildPrompt: "What would your researchers like to build?",
        firstQuestion: {
          _key: "question1",
          _type: "textQuestion",
          label: "Research field",
          placeholder: "e.g. environmental science, forestry, health",
        },
      },
    },
  ],
  fi: [
    {
      id: "segment-students-fi",
      segment: "Students",
      slug: "vibe-coding-opiskelijoille",
      seo: {
        title: "Vibe coding -työpaja opiskelijoille",
        description:
          "Opiskelijat tekevät ja julkaisevat oman sivustonsa tai sovelluksensa Lovablella 90 minuutin vibe coding -työpajassa, joka räätälöidään heidän alalleen.",
      },
      hero: {
        title: "Opetetaan opiskelijat tekemään omat sovelluksensa ja sivustonsa tekoälyllä",
        subtitle:
          "ShadowStack järjestää 90 minuutin vibe coding -työpajoja, joissa opiskelijat oppivat tekemään verkkosivuja ja verkkosovelluksia Lovable-tekoälytyökalulla. Jokainen työpaja räätälöidään opiskelijoidesi alalle.",
      },
      singleNote: "Yhdelle 10–20 opiskelijan ryhmälle.",
      tailoredIncluded: "Etukäteen tehdyt esimerkit opiskelijoidesi alalta",
      problemTitle: "Opiskelijoilla on ideoita paljon ennen kuin he osaavat koodata",
      needs: [
        [
          "Portfolio, joka näyttää osaamisen",
          "CV kertoo vähän, ja portfoliosivusto vaatii taitoja, joita ei vielä ole.",
          "Muotoilun opiskelija julkaisee portfoliosivuston, jolla on hänen kolme parasta työtään.",
        ],
        [
          "Prototyyppi diojen sijaan",
          "Kurssiprojektit jäävät diaesityksiksi, koska kukaan tiimissä ei osaa koodata.",
          "Liiketalouden opiskelijatiimi tekee sovellusideastaan toimivan version ja esittelee sen loppuesityksessä.",
        ],
        [
          "Työkalu omiin opintoihin",
          "Opinnäytetyön haastattelut ja lähteet hajoavat muistiinpanoihin ja taulukoihin.",
          "Opinnäytetyön tekijä tekee sovelluksen, johon hän kirjaa haastattelumuistiinpanot ja luokittelee teemat.",
        ],
      ],
      examplesStep:
        "Näytämme etukäteen ryhmän alalle tehdyt esimerkit ja kerromme, miten teimme ne.",
      buildStep:
        "Jokainen tekee oman sivustonsa, prototyyppinsä tai työkalunsa, ja autamme jokaista erikseen.",
      faqTitle: "Kysymyksiä vibe codingista ja työpajasta",
      faq: [
        shared.fi.whatIs as unknown as [string, string],
        [
          "Miksi opiskelijan kannattaa opetella vibe codingia?",
          "Vibe codingin avulla opiskelija voi tehdä ideoistaan toimivia sivustoja ja sovelluksia jo opintojen aikana, kauan ennen kuin osaisi koodata ne itse. Hän voi tehdä portfoliotöitä, prototyyppejä kurssiprojekteihin ja työkaluja omiin opintoihinsa. Tekoälytyökalut ovat tulossa osaksi arkista työtä useimmilla aloilla, ja työpajassa opiskelijat pääsevät harjoittelemaan yhden käyttöä käytännössä.",
        ],
        [
          "Tarvitsevatko opiskelijat koodauskokemusta?",
          "Eivät tarvitse. Opiskelijat kertovat tavallisella kielellä, mitä haluavat, ja Lovable kirjoittaa koodin. Työpaja sopii minkä tahansa alan opiskelijoille, liiketaloudesta ja muotoilusta hoitotyöhön ja metsäalaan.",
        ],
        [
          "Kenelle vibe coding -työpaja sopii?",
          "Työpajaan osallistuvat minkä tahansa alan opiskelijat, ja sen tilaa heidän ryhmälleen opettaja, koulutusohjelma tai korkeakoulun palvelut. Työpaja sopii yliopistojen, ammattikorkeakoulujen ja toisen asteen oppilaitosten kursseille, yrittäjyys- ja innovaatio-ohjelmiin sekä urapalveluihin.",
        ],
        [
          "Miten työpaja eroaa tekoälykoulutuksesta tai webinaarista?",
          "ShadowStackin vibe coding -työpajassa opiskelijat tekevät omaa projektiaan 55 minuuttia 90 minuutista. Räätälöimme esimerkit heidän alalleen ja autamme jokaista erikseen. Jokainen julkaisee sivustonsa tai sovelluksensa ennen kuin työpaja päättyy.",
        ],
        [
          "Mitä työpajassa ehtii tehdä 90 minuutissa?",
          "Jokainen opiskelija tekee yhden pienen verkkosivuston tai verkkosovelluksen ja julkaisee sen. Muotoilun opiskelija voi tehdä esimerkiksi portfoliosivuston parhaista töistään. Kurssitiimi voi tehdä ensimmäisen version suunnittelemastaan sovelluksesta ja näyttää sen loppuesityksessä. Lopuksi kerromme, miten työtä voi jatkaa, ja lähetämme promptit ja materiaalit jälkikäteen.",
        ],
        [
          "Voiko työpajan liittää osaksi kurssia?",
          "Voi. Työpaja sopii kurssiin yhdeksi 90 minuutin kerraksi. Se toimii hyvin projektikurssin alussa, jolloin opiskelijat voivat tehdä prototyyppinsä itse. Jos kurssilla on useita ryhmiä tai työpaja tilataan useammalle kurssille, kolmen työpajan paketti on edullisempi työpajaa kohden.",
        ],
        shared.fi.price("opiskelijoidesi alalle räätälöidyt esimerkit"),
        shared.fi.format as unknown as [string, string],
        shared.fi.hosts as unknown as [string, string],
        [
          "Miten pääsen työpajaan yksittäisenä opiskelijana?",
          "Pyydä opettajaasi tai koulutusohjelmaasi tilaamaan työpaja ryhmällesi. Järjestämme työpajoja organisaatioille, ja jokaisessa on 10–20 osallistujaa. Jos asut Joensuun lähellä, voit myös tulla ShadowStackin vibe coding -jamiin rakentamaan yhdessä yhteisön kanssa. Tapahtumakalenteri on osoitteessa lu.ma/shadowstack.",
        ],
      ],
      booking: {
        title: "Varaa vibe coding -työpaja opiskelijoillesi",
        buildPrompt: "Mitä opiskelijasi haluaisivat tehdä?",
        firstQuestion: {
          _key: "question1",
          _type: "selectQuestion",
          label: "Opintojen taso",
          options: ["Toinen aste", "Ammattikorkeakoulu", "Yliopisto", "Sekaryhmä"],
        },
      },
    },
    {
      id: "segment-researchers-fi",
      segment: "Researchers",
      slug: "vibe-coding-tutkijoille",
      seo: {
        title: "Vibe coding -työpaja tutkijoille",
        description:
          "Tutkijat tekevät ja julkaisevat oman tutkimustyökalunsa, hankesivustonsa tai prototyyppinsä Lovablella 90 minuutin käytännön vibe coding -työpajassa.",
      },
      hero: {
        title: "Opetetaan tutkijat tekemään omat tutkimustyökalunsa ja prototyyppinsä",
        subtitle:
          "ShadowStack järjestää 90 minuutin vibe coding -työpajoja, joissa tutkijat oppivat tekemään verkkosivuja ja verkkosovelluksia Lovable-tekoälytyökalulla. Koodauskokemusta ei tarvita. Jokainen työpaja räätälöidään ryhmäsi tutkimukseen.",
      },
      singleNote: "Yhdelle 10–20 tutkijan ryhmälle.",
      tailoredIncluded: "Etukäteen tehdyt esimerkit ryhmäsi tutkimusalalta",
      problemTitle: "Tutkijat tietävät tarkalleen, mitä tarvitsevat, mutta eivät sitä, miten sen saa tehtyä",
      needs: [
        [
          "Työkalu aineiston keruuseen",
          "Kenttämuistiinpanot ja kyselyvastaukset kasautuvat taulukoihin.",
          "Kenttätutkija tekee sovelluksen, jolla havainnot kirjataan puhelimella.",
        ],
        [
          "Sivusto hankkeelle",
          "Tulokset jäävät raportteihin ja PDF-tiedostoihin, joita harva alan ulkopuolella lukee.",
          "Hanketiimi julkaisee sivuston, joka esittelee tulokset interaktiivisen kartan avulla.",
        ],
        [
          "Prototyyppi spin-off-ideasta",
          "Tutkimuksesta syntynyt kaupallinen idea jää paperille, kun demoa ei ole.",
          "Tutkimuksesta liiketoimintaa -tiimi tekee klikattavan prototyypin, jota se voi näyttää kumppaneille ja sijoittajille.",
        ],
      ],
      examplesStep:
        "Näytämme etukäteen ryhmän tutkimukseen tehdyt esimerkit ja kerromme, miten teimme ne.",
      buildStep:
        "Jokainen tekee oman tutkimustyökalunsa, hankesivustonsa tai prototyyppinsä, ja autamme jokaista erikseen.",
      faqTitle: "Kysymyksiä vibe codingista ja työpajasta",
      faq: [
        shared.fi.whatIs as unknown as [string, string],
        [
          "Miksi tutkijan kannattaa opetella vibe codingia?",
          "Vibe codingin avulla tutkija voi tehdä hankkeensa tarvitsemat työkalut ja prototyypit odottamatta ohjelmoijaa. Ilman ohjelmointitaustaakin voi tehdä toimivan aineistonkeruusovelluksen, hankesivuston tai demon kaupallisesta ideasta. Tutkija tuntee ongelmansa parhaiten, joten kun hän tekee työkalun itse, lopputulos on lähempänä sitä, mitä oikeasti tarvitaan.",
        ],
        [
          "Tarvitsevatko tutkijat ohjelmointikokemusta?",
          "Eivät tarvitse. Työpaja sopii minkä tahansa alan tutkijoille, myös niille, jotka eivät ole koskaan kirjoittaneet koodia. R:ää tai Pythonia jo käyttävät tutkijat oppivat nopeamman tavan tehdä työlleen verkkokäyttöliittymän.",
        ],
        [
          "Kenelle vibe coding -työpaja sopii?",
          "Työpajaan osallistuvat tutkijat, väitöskirjatutkijat ja hankehenkilöstö, ja sen tilaa heille tutkimusryhmä, hanke tai organisaation innovaatiopalvelut. Työpaja sopii yliopistoille, tutkimuslaitoksille ja tutkimushankkeille, myös spin-offia valmisteleville tutkimuksesta liiketoimintaa -tiimeille.",
        ],
        [
          "Miten työpaja eroaa tekoälykoulutuksesta tai webinaarista?",
          "ShadowStackin vibe coding -työpajassa osallistujat tekevät omaa projektiaan 55 minuuttia 90 minuutista. Räätälöimme esimerkit ryhmän tutkimukseen ja autamme jokaista erikseen. Jokainen julkaisee sivustonsa tai sovelluksensa ennen kuin työpaja päättyy.",
        ],
        [
          "Mitä työpajassa ehtii tehdä 90 minuutissa?",
          "Jokainen osallistuja tekee yhden pienen verkkosivuston tai verkkosovelluksen ja julkaisee sen. Hanketiimi voi julkaista esimerkiksi sivuston, joka esittelee sen tulokset. Kenttätutkija voi tehdä sovelluksen havaintojen kirjaamiseen. Lopuksi kerromme, miten työtä voi jatkaa, ja lähetämme promptit ja materiaalit jälkikäteen.",
        ],
        [
          "Voiko työpajassa käyttää omaa tutkimusaineistoa?",
          "Käytä työpajassa vain julkista tai keksittyä aineistoa. Lovable lähettää kuvauksesi tekoälymalleille ja säilyttää tekemänsä sovellukset omilla palvelimillaan, joten älä syötä henkilötietoja tai luottamuksellista tutkimusaineistoa. Näytämme, miten työkalun tekee esimerkkiaineistolla, niin se on valmis, kun organisaatiosi on hyväksynyt, minne oikean aineiston saa viedä.",
        ],
        shared.fi.price("ryhmäsi tutkimukseen räätälöidyt esimerkit"),
        shared.fi.format as unknown as [string, string],
        shared.fi.hosts as unknown as [string, string],
        [
          "Miten pääsen työpajaan yksittäisenä tutkijana?",
          "Pyydä tutkimusryhmääsi, hankettasi tai innovaatiopalveluja tilaamaan työpaja ryhmällesi. Järjestämme työpajoja organisaatioille, ja jokaisessa on 10–20 osallistujaa. Jos asut Joensuun lähellä, voit myös tulla ShadowStackin vibe coding -jamiin rakentamaan yhdessä yhteisön kanssa. Tapahtumakalenteri on osoitteessa lu.ma/shadowstack.",
        ],
      ],
      booking: {
        title: "Varaa vibe coding -työpaja tutkimusryhmällesi",
        buildPrompt: "Mitä tutkijasi haluaisivat tehdä?",
        firstQuestion: {
          _key: "question1",
          _type: "textQuestion",
          label: "Tutkimusala",
          placeholder: "esim. ympäristötiede, metsätiede, terveys",
        },
      },
    },
  ],
};

// Which English page each Finnish page translates.
const englishOf: Record<string, string> = {
  "segment-students-fi": "segment-students-en",
  "segment-researchers-fi": "segment-researchers-en",
};

const SYSTEM_FIELDS = ["_id", "_rev", "_createdAt", "_updatedAt"];

function build(base: Doc, lang: Lang, copy: PageCopy): Doc {
  const doc: Doc = { ...base, _id: `drafts.${copy.id}` };
  for (const f of SYSTEM_FIELDS.slice(1)) delete doc[f];

  const pricing = base.pricing as { included: string[] } & Record<string, unknown>;
  const workshop = base.workshop as { title: string; steps: Record<string, unknown>[] };
  const problem = base.problem as Record<string, unknown>;
  const booking = base.booking as Record<string, unknown>;

  Object.assign(doc, {
    segment: copy.segment,
    language: lang,
    slug: { _type: "slug", current: copy.slug },
    seo: copy.seo,
    hero: { ...(base.hero as object), ...copy.hero },
    pricing: {
      ...pricing,
      singleNote: copy.singleNote,
      // The fifth checklist item is the segment-specific "tailored examples" line.
      included: pricing.included.map((item, i) => (i === 4 ? copy.tailoredIncluded : item)),
    },
    problem: { ...problem, title: copy.problemTitle, items: needs(copy.needs) },
    workshop: {
      ...workshop,
      steps: workshop.steps.map((step) =>
        step._key === "step2"
          ? { ...step, body: copy.examplesStep }
          : step._key === "step3"
            ? { ...step, body: copy.buildStep }
            : step,
      ),
    },
    faq: { title: copy.faqTitle, items: faqItems(copy.faq) },
    booking: {
      ...booking,
      title: copy.booking.title,
      buildPrompt: copy.booking.buildPrompt,
      fields: [
        copy.booking.firstQuestion,
        countQuestion[lang],
        formatQuestion[lang],
        datesQuestion[lang],
      ],
    },
  });

  if (lang === "fi") {
    // A weak reference until the English page is published; the Studio makes
    // it a normal one when this page is published.
    doc.translationOf = {
      _type: "reference",
      _ref: englishOf[copy.id],
      _weak: true,
      _strengthenOnPublish: { type: "segmentPage" },
    };
  } else {
    delete doc.translationOf;
  }
  return doc;
}

async function main() {
  const tx = client.transaction();
  const built: Doc[] = [];
  for (const lang of ["en", "fi"] as const) {
    const base = await client.fetch<Doc | null>(
      `*[_type == "segmentPage" && slug.current == $slug && language == $lang && !(_id in path("drafts.**"))][0]`,
      { slug: BASE_SLUGS[lang], lang },
    );
    if (!base) throw new Error(`Base page ${BASE_SLUGS[lang]} not found.`);

    for (const copy of pages[lang]) {
      const taken = await client.fetch<string | null>(
        `*[_type == "segmentPage" && slug.current == $slug && !(_id in [$id, $draft])][0]._id`,
        { slug: copy.slug, id: copy.id, draft: `drafts.${copy.id}` },
      );
      if (taken) throw new Error(`The URL ${copy.slug} is already used by ${taken}.`);

      const doc = build(base, lang, copy);
      built.push(doc);
      if (replace) tx.createOrReplace(doc);
      else tx.createIfNotExists(doc);
      console.log(`${replace ? "Writing" : "Creating if missing"}: ${doc._id} (/${lang === "fi" ? "fi/" : ""}${copy.slug})`);
    }
  }
  if (dryRun) {
    console.log(JSON.stringify(built, null, 2));
    return;
  }
  await tx.commit();
  console.log("Done. Review and publish the drafts in the Studio, English first.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
