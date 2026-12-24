import type { CollectionConfig } from "payload";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { formatSlug } from "../hooks/formatSlug";

export const Articles: CollectionConfig = {
  slug: "articles",
  labels: { singular: "Article", plural: "Articles" },
  access: {
    read: ({ req: { user } }) => (user ? true : { _status: { equals: "published" } }),
  },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "category", "publishedDate", "_status"],
  },
  versions: {
    drafts: true,
  },
  fields: [
    { name: "title", type: "text", required: true },
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      index: true,
      admin: { description: "Dibuat otomatis dari judul jika dikosongkan." },
      hooks: { beforeValidate: [formatSlug("title")] },
    },
    { name: "excerpt", type: "textarea", required: true },
    { name: "category", type: "text", required: true },
    { name: "author", type: "text", defaultValue: "Tim Gleam Tech" },
    { name: "coverImage", type: "upload", relationTo: "media" },
    { name: "content", type: "richText", required: true, editor: lexicalEditor() },
    { name: "publishedDate", type: "date", required: true, defaultValue: () => new Date().toISOString() },
  ],
};
