import { defineArrayMember, defineField, defineType } from "sanity";
import { arts, moments } from "@/lib/moments";

export const post = defineType({
  name: "post",
  title: "Story",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "excerpt",
      title: "Short teaser",
      type: "text",
      rows: 2,
      validation: (r) => r.required().max(160),
    }),
    defineField({
      name: "publishedAt",
      title: "Publish date",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
      validation: (r) => r.required(),
    }),
    defineField({
      name: "moment",
      type: "string",
      options: { list: moments.map((m) => ({ title: m.label, value: m.slug })) },
      validation: (r) => r.required(),
    }),
    defineField({ name: "age", title: "Child's age", type: "number", validation: (r) => r.required().integer().min(0).max(18) }),
    defineField({
      name: "art",
      title: "Illustration",
      description: "Shown on cards when there is no cover photo.",
      type: "string",
      options: { list: arts, layout: "radio" },
      initialValue: "puddle",
    }),
    defineField({
      name: "coverImage",
      title: "Cover photo (optional)",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", type: "string", title: "Alt text" })],
    }),
    defineField({ name: "author", type: "string", title: "Written by" }),
    defineField({
      name: "body",
      type: "array",
      validation: (r) => r.required().min(1),
      of: [
        defineArrayMember({ type: "block", styles: [{ title: "Normal", value: "normal" }] }),
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({ name: "alt", type: "string", title: "Alt text" }),
            defineField({ name: "caption", type: "string" }),
          ],
        }),
        defineArrayMember({
          name: "pullQuote",
          title: "Pull quote",
          type: "object",
          fields: [defineField({ name: "text", type: "text", rows: 2, validation: (r) => r.required() })],
          preview: { select: { title: "text" } },
        }),
        defineArrayMember({
          name: "tips",
          title: "Try this box",
          type: "object",
          fields: [
            defineField({ name: "title", type: "string", validation: (r) => r.required() }),
            defineField({ name: "items", type: "array", of: [{ type: "string" }], validation: (r) => r.min(1) }),
          ],
          preview: { select: { title: "title" } },
        }),
      ],
    }),
  ],
  orderings: [{ title: "Newest first", name: "dateDesc", by: [{ field: "publishedAt", direction: "desc" }] }],
  preview: { select: { title: "title", subtitle: "moment", media: "coverImage" } },
});
