import { defineField, defineType } from "sanity";

export const technology = defineType({
  name: "technology",
  title: "Technology",
  type: "document",
  orderings: [
    { title: "Display order", name: "displayOrderAsc", by: [{ field: "displayOrder", direction: "asc" }] },
  ],
  fields: [
    defineField({ name: "name", title: "Name", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "category", title: "Category", type: "string", options: { list: ["language", "framework", "library", "tool", "platform", "other"] } }),
    defineField({
      name: "status",
      title: "Learning context",
      type: "string",
      options: {
        list: [
          { title: "Currently using", value: "using" },
          { title: "Currently learning / exploring", value: "exploring" },
        ],
      },
      initialValue: "using",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "icon",
      title: "Icon / image",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "altText", title: "Alternative text", type: "string" })],
    }),
    defineField({ name: "shortDescription", title: "Short description", type: "text", rows: 3 }),
    defineField({ name: "displayOrder", title: "Display order", type: "number", initialValue: 0 }),
    defineField({ name: "visible", title: "Visible", type: "boolean", initialValue: true }),
  ],
  preview: { select: { title: "name", subtitle: "category", media: "icon" } },
});
