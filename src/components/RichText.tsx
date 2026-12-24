import { RichText as PayloadRichText } from "@payloadcms/richtext-lexical/react";

export function RichText({ content }: { content: object }) {
  return (
    <div className="prose-article">
      <PayloadRichText data={content as unknown as Parameters<typeof PayloadRichText>[0]["data"]} />
    </div>
  );
}
