import { defineField, defineType } from "sanity";

export const seo = defineType({
  name: "seo",
  title: "SEO",
  type: "object",
  description: "Optional. Empty fields fall back to the page's own content.",
  options: { collapsible: true, collapsed: true },
  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (rule) =>
        rule.max(60).warning("Search engines may cut off longer titles."),
    }),
    defineField({
      name: "description",
      type: "text",
      rows: 3,
      validation: (rule) =>
        rule.max(160).warning("Search engines may cut off longer descriptions."),
    }),
    defineField({ name: "image", title: "Social preview image", type: "image" }),
  ],
});
