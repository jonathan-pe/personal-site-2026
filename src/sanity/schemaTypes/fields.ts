import { defineArrayMember, defineField } from "sanity";

export const markdownHint =
  "You can use **bold**, *italics*, [links](https://example.com) and `code`.";

/** A list of short Markdown paragraphs, shown as bullets on the site. */
export const markdownList = (name: string, title: string, hint = "") =>
  defineField({
    name,
    title,
    type: "array",
    description: `${hint} ${markdownHint}`.trim(),
    of: [defineArrayMember({ type: "text", rows: 3 })],
  });

/** The last fields of every kind of content that has its own page. */
export const sharedFields = [
  markdownList("challenges", "What was hard"),
  markdownList("learnings", "What I learned"),
  defineField({
    name: "tech",
    type: "array",
    of: [defineArrayMember({ type: "string" })],
    options: { layout: "tags" },
  }),
  defineField({ name: "seo", title: "SEO", type: "seo" }),
];
