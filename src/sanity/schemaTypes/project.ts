import { defineArrayMember, defineField, defineType } from "sanity";

import { statusLabels } from "../../content/format";

import { markdownHint, markdownList, sharedFields } from "./fields";

export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "title" },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "summary",
      type: "text",
      rows: 3,
      description: markdownHint,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "status",
      type: "string",
      options: {
        list: Object.entries(statusLabels).map(([value, title]) => ({
          title,
          value,
        })),
      },
    }),
    defineField({ name: "featured", type: "boolean", initialValue: false }),
    defineField({ name: "liveUrl", title: "Live URL", type: "url" }),
    defineField({
      name: "repositories",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "name", type: "string" }),
            defineField({
              name: "url",
              title: "URL",
              type: "url",
              validation: (rule) => rule.required(),
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: "images",
      type: "array",
      of: [
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              title: "Alt text",
              type: "string",
              validation: (rule) => rule.required(),
            }),
          ],
        }),
      ],
    }),
    markdownList("features", "What it does"),
    ...sharedFields,
  ],
  preview: {
    select: { title: "title", subtitle: "status", media: "images.0" },
  },
});
