import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./sanity/schemaTypes";

/** Sanity Studio only exposes SANITY_STUDIO_* vars to the browser bundle */
const projectId = process.env.SANITY_STUDIO_PROJECT_ID ?? "";
const dataset = process.env.SANITY_STUDIO_DATASET ?? "production";

const singletonTypes = new Set([
  "siteSettings",
  "homePage",
  "teamPage",
  "papersPage",
  "whitePapersPage",
  "blogsPage",
]);

export default defineConfig({
  name: "coptas",
  title: "CoPTaS Website",
  projectId,
  dataset,
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Content")
          .items([
            S.listItem()
              .title("Site Settings")
              .id("siteSettings")
              .child(
                S.document()
                  .schemaType("siteSettings")
                  .documentId("siteSettings"),
              ),
            S.listItem()
              .title("Home Page")
              .id("homePage")
              .child(
                S.document().schemaType("homePage").documentId("homePage"),
              ),
            S.listItem()
              .title("Team Page")
              .id("teamPage")
              .child(
                S.document().schemaType("teamPage").documentId("teamPage"),
              ),
            S.listItem()
              .title("Papers Page")
              .id("papersPage")
              .child(
                S.document().schemaType("papersPage").documentId("papersPage"),
              ),
            S.listItem()
              .title("White Papers Page")
              .id("whitePapersPage")
              .child(
                S.document()
                  .schemaType("whitePapersPage")
                  .documentId("whitePapersPage"),
              ),
            S.listItem()
              .title("Blogs Page")
              .id("blogsPage")
              .child(
                S.document().schemaType("blogsPage").documentId("blogsPage"),
              ),
            S.divider(),
            S.documentTypeListItem("teamMember").title("Team Members"),
            S.documentTypeListItem("publishedPaper").title("Published Papers"),
            S.documentTypeListItem("whitePaper").title(
              "Non-peer-reviewed & White Papers",
            ),
            S.documentTypeListItem("blogPost").title("Blogs"),
          ]),
    }),
  ],
  schema: {
    types: schemaTypes,
    templates: (templates) =>
      templates.filter(({ schemaType }) => !singletonTypes.has(schemaType)),
  },
});
