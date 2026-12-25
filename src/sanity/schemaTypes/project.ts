import { defineArrayMember, defineField, defineType } from "sanity";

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
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "status",
      type: "string",
      options: {
        list: [
          { title: "Live", value: "live" },
          { title: "In development", value: "in-development" },
          { title: "Archived", value: "archived" },
          { title: "Concept", value: "concept" },
        ],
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
    defineField({
      name: "features",
      title: "What it does",
      type: "array",
      description: "Put ** around words to make them bold, like **this**.",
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
  preview: {
    select: { title: "title", subtitle: "status", media: "images.0" },
  },
});
