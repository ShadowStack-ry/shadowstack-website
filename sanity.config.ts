"use client";

/**
 * Configuration for the embedded Sanity Studio, mounted at /studio.
 * This file is also imported by the Studio route in src/app/studio.
 */
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { apiVersion, dataset, projectId } from "./src/sanity/env";
import { schema } from "./src/sanity/schemaTypes";
import { structure } from "./src/sanity/structure";

export default defineConfig({
  basePath: "/studio",
  projectId,
  dataset,
  schema,
  document: {
    // The privacy notice has one fixed document per language, opened from the
    // sidebar, so it isn't offered under "Create new".
    newDocumentOptions: (prev) =>
      prev.filter((item) => item.templateId !== "privacyPage"),
  },
  plugins: [
    structureTool({ structure }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
});
