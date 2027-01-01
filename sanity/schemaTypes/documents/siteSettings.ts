import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({ name: "siteName", title: "Site name", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "developerName", title: "Developer name", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "roleTitle", title: "Role / title", type: "string" }),
    defineField({ name: "tagline", title: "Short tagline", type: "text", rows: 2 }),
    defineField({ name: "defaultSeoTitle", title: "Default SEO title", type: "string" }),
    defineField({ name: "seoDescription", title: "SEO description", type: "text", rows: 3 }),
    defineField({
      name: "openGraphImage",
      title: "Open Graph image",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "altText", title: "Alternative text", type: "string" })],
    }),
    defineField({
      name: "sections",
      title: "Section visibility and order",
      description: "Only controls sections that are implemented on the public site.",
      type: "array",
      of: [
        defineField({
          name: "section",
          title: "Section",
          type: "object",
          fields: [
            defineField({
              name: "key",
              title: "Section key",
              type: "string",
              options: {
                list: [
                  { title: "Intro", value: "intro" },
                  { title: "Hero", value: "hero" },
                  { title: "About", value: "about" },
                  { title: "Work", value: "work" },
                  { title: "Tech stack", value: "techStack" },
                  { title: "Certificates", value: "certificates" },
                  { title: "Academics", value: "academics" },
                  { title: "Contact", value: "contact" },
                  { title: "Experience (future)", value: "experience" },
                ],
              },
              validation: (rule) => rule.required(),
            }),
            defineField({ name: "visible", title: "Visible", type: "boolean", initialValue: true }),
          ],
          preview: {
            select: { title: "key", subtitle: "visible" },
            prepare: ({ title, subtitle }) => ({ title, subtitle: subtitle ? "Visible" : "Hidden" }),
          },
        }),
      ],
    }),
  ],
  preview: { select: { title: "siteName", subtitle: "developerName" } },
});
