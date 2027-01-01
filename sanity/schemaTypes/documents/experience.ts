import { defineField, defineType } from "sanity";

export const experience = defineType({
  name: "experience",
  title: "Experience",
  type: "document",
  orderings: [
    { title: "Display order", name: "displayOrderAsc", by: [{ field: "displayOrder", direction: "asc" }] },
    { title: "Start date, newest", name: "startDateDesc", by: [{ field: "startDate", direction: "desc" }] },
  ],
  fields: [
    defineField({ name: "employer", title: "Employer", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "roleTitle", title: "Role / title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "startDate", title: "Start date", type: "date", validation: (rule) => rule.required() }),
    defineField({ name: "endDate", title: "End date", type: "date", hidden: ({ parent }) => parent?.currentRole === true }),
    defineField({ name: "currentRole", title: "Current role", type: "boolean", initialValue: false }),
    defineField({ name: "location", title: "Location", type: "string" }),
    defineField({ name: "description", title: "Description", type: "text", rows: 5 }),
    defineField({
      name: "technologies",
      title: "Technologies",
      type: "array",
      of: [defineField({ name: "technology", type: "reference", to: [{ type: "technology" }] })],
    }),
    defineField({ name: "displayOrder", title: "Display order", type: "number", initialValue: 0 }),
    defineField({ name: "visible", title: "Visible", type: "boolean", initialValue: false }),
  ],
  preview: { select: { title: "roleTitle", subtitle: "employer" } },
});
