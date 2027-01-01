import { defineField, defineType } from "sanity";

export const profile = defineType({
  name: "profile",
  title: "Profile",
  type: "document",
  fields: [
    defineField({ name: "shortBio", title: "Short bio", type: "text", rows: 4 }),
    defineField({ name: "email", title: "Email", type: "string", validation: (rule) => rule.email() }),
    defineField({ name: "location", title: "Location", type: "string" }),
    defineField({
      name: "resume",
      title: "Resume",
      type: "file",
      options: { accept: ".pdf,application/pdf" },
    }),
    defineField({
      name: "portrait",
      title: "Portrait",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "altText", title: "Alternative text", type: "string" })],
    }),
    defineField({ name: "contactSummary", title: "Contact summary", type: "text", rows: 3 }),
  ],
  preview: { select: { title: "shortBio", subtitle: "email", media: "portrait" } },
});
