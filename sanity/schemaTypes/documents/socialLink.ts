import { defineField, defineType } from "sanity";

export const socialLink = defineType({
  name: "socialLink",
  title: "Social link",
  type: "document",
  orderings: [
    { title: "Display order", name: "displayOrderAsc", by: [{ field: "displayOrder", direction: "asc" }] },
  ],
  fields: [
    defineField({
      name: "platform",
      title: "Platform",
      type: "string",
      options: {
        list: ["github", "linkedin", "x", "instagram", "leetcode", "other"].map((value) => ({
          title: value === "x" ? "X / Twitter" : value[0].toUpperCase() + value.slice(1),
          value,
        })),
      },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "label", title: "Accessible label", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "url", title: "URL", type: "url", validation: (rule) => rule.required() }),
    defineField({ name: "iconKey", title: "Icon key", type: "string", description: "A frontend-defined icon key, not a component name." }),
    defineField({ name: "displayOrder", title: "Display order", type: "number", initialValue: 0 }),
    defineField({ name: "visible", title: "Visible", type: "boolean", initialValue: true }),
  ],
  preview: { select: { title: "label", subtitle: "url" } },
});
