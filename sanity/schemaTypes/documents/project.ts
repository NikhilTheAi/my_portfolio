import { defineField, defineType } from "sanity";

const richDescription = [
  defineField({
    name: "description",
    title: "Full rich description",
    type: "array",
    of: [
      defineField({
        name: "block",
        type: "block",
        styles: [
          { title: "Normal", value: "normal" },
          { title: "Heading 2", value: "h2" },
          { title: "Heading 3", value: "h3" },
          { title: "Quote", value: "blockquote" },
        ],
        lists: [{ title: "Bullet", value: "bullet" }, { title: "Numbered", value: "number" }],
        marks: {
          decorators: [{ title: "Strong", value: "strong" }, { title: "Emphasis", value: "em" }],
          annotations: [
            defineField({
              name: "link",
              title: "Link",
              type: "object",
              fields: [
                defineField({ name: "href", title: "URL", type: "url", validation: (rule) => rule.required() }),
                defineField({ name: "openInNewTab", title: "Open in new tab", type: "boolean", initialValue: false }),
              ],
            }),
          ],
        },
      }),
    ],
  }),
];

export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  orderings: [
    { title: "Display order", name: "displayOrderAsc", by: [{ field: "displayOrder", direction: "asc" }] },
    { title: "Project date, newest", name: "projectDateDesc", by: [{ field: "projectDate", direction: "desc" }] },
  ],
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "displayOrder", title: "Display order", type: "number", initialValue: 0 }),
    defineField({ name: "category", title: "Category", type: "string" }),
    defineField({
      name: "projectType",
      title: "Project type",
      type: "array",
      of: [{ type: "string" }],
      options: {
        list: [
          { title: "AI/ML", value: "aiMl" },
          { title: "Full Stack", value: "fullStack" },
          { title: "Software", value: "software" },
          { title: "Experiment", value: "experiment" },
          { title: "Other", value: "other" },
        ],
      },
    }),
    defineField({ name: "shortSummary", title: "Short summary", type: "text", rows: 3, validation: (rule) => rule.required().max(240) }),
    ...richDescription,
    defineField({
      name: "aiMlDetails",
      title: "AI/ML project details",
      description: "Optional structured case-study details for AI/ML projects.",
      type: "aiMlProjectDetails",
    }),
    defineField({
      name: "technologies",
      title: "Technologies",
      type: "array",
      of: [defineField({ name: "technology", type: "reference", to: [{ type: "technology" }] })],
    }),
    defineField({
      name: "thumbnail",
      title: "Thumbnail",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "altText", title: "Alternative text", type: "string", validation: (rule) => rule.required() })],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "gallery",
      title: "Gallery images",
      type: "array",
      of: [
        defineField({
          name: "galleryImage",
          title: "Gallery image",
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({ name: "altText", title: "Alternative text", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "caption", title: "Caption", type: "string" }),
          ],
        }),
      ],
    }),
    defineField({
      name: "video",
      title: "Optional video",
      type: "file",
      options: { accept: "video/*" },
      description: "Prefer a compressed, short preview and provide a thumbnail poster.",
    }),
    defineField({ name: "githubUrl", title: "GitHub URL", type: "url" }),
    defineField({ name: "liveUrl", title: "Live URL", type: "url" }),
    defineField({ name: "featured", title: "Featured", type: "boolean", initialValue: false }),
    defineField({ name: "projectDate", title: "Project date", type: "date" }),
    defineField({ name: "visible", title: "Visible", type: "boolean", initialValue: false }),
  ],
  preview: { select: { title: "title", subtitle: "category", media: "thumbnail" } },
});
