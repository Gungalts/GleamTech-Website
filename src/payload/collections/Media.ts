import type { CollectionConfig } from "payload";

export const Media: CollectionConfig = {
  slug: "media",
  access: {
    read: () => true,
  },
  upload: {
    staticDir: "media",
    imageSizes: [
      { name: "card", width: 800, height: 600 },
      { name: "og", width: 1200, height: 630 },
    ],
    mimeTypes: ["image/*"],
  },
  fields: [
    {
      name: "alt",
      type: "text",
      admin: { description: "Mendeskripsikan gambar untuk aksesibilitas dan SEO." },
    },
  ],
};
