import { defineField, defineType } from "sanity";

export const education = defineType({
  name: "education",
  title: "Education",
  type: "document",
  orderings: [
    { title: "Display order", name: "displayOrderAsc", by: [{ field: "displayOrder", direction: "asc" }] },
  ],
  fields: [
    defineField({ name: "degreeCourse", title: "Degree / course", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "institution", title: "Institution", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "status",
      title: "Study status",
      type: "string",
      options: {
        list: [
          { title: "Completed", value: "completed" },
          { title: "Currently pursuing", value: "inProgress" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "startYear", title: "Start year", type: "number", validation: (rule) => rule.integer().min(1900).max(2200) }),
    defineField({
      name: "endYear",
      title: "End year",
      type: "number",
      hidden: ({ parent }) => parent?.status === "inProgress",
      validation: (rule) => rule.integer().min(1900).max(2200),
    }),
    defineField({ name: "location", title: "Location", type: "string" }),
    defineField({ name: "grade", title: "Grade / CGPA", type: "string" }),
    defineField({ name: "description", title: "Description", type: "text", rows: 4 }),
    defineField({ name: "displayOrder", title: "Display order", type: "number", initialValue: 0 }),
    defineField({ name: "visible", title: "Visible", type: "boolean", initialValue: false }),
  ],
  preview: { select: { title: "degreeCourse", subtitle: "institution" } },
});
