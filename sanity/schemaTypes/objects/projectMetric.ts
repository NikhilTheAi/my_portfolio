import { defineField, defineType } from "sanity";

export const projectMetric = defineType({
  name: "projectMetric",
  title: "Metric / result",
  type: "object",
  fields: [
    defineField({ name: "name", title: "Metric name", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "value", title: "Metric value", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "note", title: "Note", type: "text", rows: 2 }),
  ],
  preview: { select: { title: "name", subtitle: "value" } },
});