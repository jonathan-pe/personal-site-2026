import { defineField, defineType } from "sanity";

import { markdownHint, markdownList, sharedFields } from "./fields";

export const job = defineType({
  name: "job",
  title: "Job",
  type: "document",
  fields: [
    defineField({
      name: "company",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "company" },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "role",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "startDate",
      type: "date",
      options: { dateFormat: "MMM YYYY" },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "endDate",
      type: "date",
      description: "Leave empty for your current job.",
      options: { dateFormat: "MMM YYYY" },
      validation: (rule) => rule.min(rule.valueOfField("startDate")),
    }),
    defineField({
      name: "frontendShare",
      title: "Frontend share (%)",
      type: "number",
      description: "The rest is shown as backend.",
      validation: (rule) => rule.required().integer().min(0).max(100),
    }),
    defineField({
      name: "summary",
      type: "text",
      rows: 3,
      description: `The intro at the top of this job's page. ${markdownHint}`,
    }),
    markdownList(
      "highlights",
      "What I did",
      "Put the strongest first. The home page may show only the first few.",
    ),
    ...sharedFields,
  ],
  orderings: [
    {
      title: "Newest first",
      name: "startDateDesc",
      by: [{ field: "startDate", direction: "desc" }],
    },
  ],
  preview: {
    select: { title: "company", subtitle: "role" },
  },
});
