import { defineField, defineType } from "sanity";

export const certificate = defineType({
  name: "certificate",
  title: "Certificate",
  type: "document",
  orderings: [
    { title: "Display order", name: "displayOrderAsc", by: [{ field: "displayOrder", direction: "asc" }] },
    { title: "Issue date, newest", name: "issueDateDesc", by: [{ field: "issueDate", direction: "desc" }] },
  ],
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "issuer", title: "Issuer", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "issueDate", title: "Issue date", type: "date" }),
    defineField({
      name: "image",
      title: "Certificate image",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "altText", title: "Image alt text", type: "string", validation: (rule) => rule.required() })],
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "credentialUrl", title: "Credential URL", type: "url" }),
    defineField({ name: "credentialId", title: "Credential ID", type: "string" }),
    defineField({ name: "displayOrder", title: "Display order", type: "number", initialValue: 0 }),
    defineField({ name: "visible", title: "Visible", type: "boolean", initialValue: false }),
  ],
  preview: { select: { title: "title", subtitle: "issuer", media: "image" } },
});
