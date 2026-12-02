import { defineField, defineType } from "sanity";
import { TagIcon } from "@sanity/icons";
import { slugOptions } from "./shared";

export const categoryType = defineType({
  name: "category",
  title: "Category",
  type: "document",
  icon: TagIcon,
  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      type: "slug",
      options: slugOptions("title"),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "description",
      type: "text",
      rows: 2,
      description: "Optional. A short summary of what this category covers.",
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "description" },
  },
});
