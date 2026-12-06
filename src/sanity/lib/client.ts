import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "../env";

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  // In development, read straight from the API so Studio edits show on reload.
  useCdn: process.env.NODE_ENV === "production",
});
