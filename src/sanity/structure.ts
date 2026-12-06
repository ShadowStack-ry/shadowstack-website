import type { StructureResolver } from "sanity/structure";
import { LockIcon } from "@sanity/icons";
import { PRIVACY_PAGE_LANGUAGES } from "./schemaTypes/privacyPage";

// Studio sidebar: workshop pages for each customer segment first, then the blog,
// then the privacy notice (one fixed document per language).
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      S.documentTypeListItem("segmentPage").title("Segment pages"),
      S.divider(),
      S.documentTypeListItem("blogPost").title("Blog posts"),
      S.documentTypeListItem("author").title("Authors"),
      S.divider(),
      S.listItem()
        .title("Privacy notice")
        .icon(LockIcon)
        .child(
          S.list()
            .title("Privacy notice")
            .items(
              PRIVACY_PAGE_LANGUAGES.map(({ title, value }) =>
                S.listItem()
                  .title(title)
                  .id(`privacyPage-${value}`)
                  .icon(LockIcon)
                  .child(
                    S.document()
                      .schemaType("privacyPage")
                      .documentId(`privacyPage-${value}`)
                      .title(`Privacy notice (${title})`),
                  ),
              ),
            ),
        ),
    ]);
