import { defineArrayMember, defineField, defineType } from "sanity";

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
      description: "The intro at the top of this job's page.",
    }),
    defineField({
      name: "highlights",
      title: "What I did",
      type: "array",
      description:
        "Put the strongest first. The home page may show only the first few. Put ** around words to make them bold, like **this**.",
      of: [defineArrayMember({ type: "text", rows: 3 })],
    }),
    defineField({
      name: "challenges",
      title: "What was hard",
      type: "array",
      description: "Put ** around words to make them bold, like **this**.",
      of: [defineArrayMember({ type: "text", rows: 3 })],
    }),
    defineField({
      name: "learnings",
      title: "What I learned",
      type: "array",
      description: "Put ** around words to make them bold, like **this**.",
      of: [defineArrayMember({ type: "text", rows: 3 })],
    }),
    defineField({
      name: "tech",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      options: { layout: "tags" },
    }),
    defineField({ name: "seo", title: "SEO", type: "seo" }),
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
