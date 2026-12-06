import { defineCliConfig } from "sanity/cli";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;

export default defineCliConfig({
  api: { projectId, dataset },
  autoUpdates: true,
  // The Studio is hosted inside the website at /studio. It's registered with
  // Sanity (`npx sanity deploy --external --url https://shadowstack.sh/studio`)
  // so it shows up in sanity.io/manage under Studios.
  deployment: { appId: "vrdzitfxl7ta1dc0cqyz0b4l" },
});
