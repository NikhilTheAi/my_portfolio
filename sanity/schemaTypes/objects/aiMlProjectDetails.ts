import { defineField, defineType } from "sanity";

export const aiMlProjectDetails = defineType({
  name: "aiMlProjectDetails",
  title: "AI/ML project details",
  type: "object",
  fields: [
    defineField({
      name: "taskTypes",
      title: "Problem / task type",
      type: "array",
      of: [
        defineField({
          name: "taskType",
          title: "Task type",
          type: "string",
        }),
      ],
    }),
    defineField({ name: "datasetName", title: "Dataset name", type: "string" }),
    defineField({ name: "datasetUrl", title: "Dataset URL", type: "url" }),
    defineField({ name: "datasetSummary", title: "Dataset size / summary", type: "text", rows: 3 }),
    defineField({ name: "modelApproach", title: "Model / approach", type: "text", rows: 4 }),
    defineField({ name: "evaluationSummary", title: "Evaluation", type: "text", rows: 3 }),
    defineField({
      name: "metrics",
      title: "Evaluation metrics / results",
      type: "array",
      of: [defineField({ name: "metric", type: "projectMetric" })],
    }),
    defineField({ name: "keyResultSummary", title: "Key result / summary", type: "text", rows: 3 }),
    defineField({
      name: "status",
      title: "Project status",
      type: "string",
      options: {
        list: ["Experiment", "In Development", "Deployed"].map((value) => ({ title: value, value })),
      },
    }),
    defineField({ name: "huggingFaceUrl", title: "Hugging Face URL", type: "url" }),
    defineField({ name: "kaggleUrl", title: "Kaggle URL", type: "url" }),
  ],
});