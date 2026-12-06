import { type SchemaTypeDefinition } from "sanity";
import { segmentPage } from "./segmentPage";
import { blogPost } from "./blogPost";
import { author } from "./author";
import { privacyPage } from "./privacyPage";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [segmentPage, blogPost, author, privacyPage],
};
