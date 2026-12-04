import type { StructureResolver } from "sanity/structure";

// Studio sidebar: workshop pages for each customer segment first, then the blog.
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      S.documentTypeListItem("segmentPage").title("Segment pages"),
      S.divider(),
      S.documentTypeListItem("blogPost").title("Blog posts"),
      S.documentTypeListItem("author").title("Authors"),
    ]);
