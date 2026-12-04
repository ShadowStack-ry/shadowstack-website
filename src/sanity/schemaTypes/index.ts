import { type SchemaTypeDefinition } from "sanity";
import { segmentPage } from "./segmentPage";
import { blogPost } from "./blogPost";
import { author } from "./author";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [segmentPage, blogPost, author],
};
