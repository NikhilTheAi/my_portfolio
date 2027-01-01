"use client";

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { sanityEnv } from "./sanity/env";
import { schemaTypes, singletonTypes } from "./sanity/schemaTypes";

const projectId = sanityEnv.projectId || "missingprojectid";
const dataset = sanityEnv.dataset || "production";

export default defineConfig({
  name: "portfolio",
  title: "Portfolio CMS",
  basePath: "/studio",
  projectId,
  dataset,
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Portfolio content")
          .items([
            S.listItem()
              .title("Site Settings")
              .id("siteSettings")
              .child(S.document().schemaType("siteSettings").documentId("siteSettings")),
            S.listItem()
              .title("Profile")
              .id("profile")
              .child(S.document().schemaType("profile").documentId("profile")),
            S.divider(),
            S.documentTypeListItem("project").title("Projects"),
            S.documentTypeListItem("technology").title("Technologies"),
            S.documentTypeListItem("certificate").title("Certificates"),
            S.documentTypeListItem("education").title("Education"),
            S.documentTypeListItem("experience").title("Experience"),
            S.documentTypeListItem("socialLink").title("Social links"),
          ]),
    }),
  ],
  schema: {
    types: schemaTypes,
    templates: (templates) =>
      templates.filter((template) => !singletonTypes.includes(template.schemaType as (typeof singletonTypes)[number])),
  },
});
