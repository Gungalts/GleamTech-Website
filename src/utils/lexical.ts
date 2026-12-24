type LexicalNode = {
  text?: string;
  children?: LexicalNode[];
};

export function lexicalToPlainText(content: unknown): string {
  const parts: string[] = [];
  const walk = (node?: LexicalNode) => {
    if (!node) return;
    if (typeof node.text === "string") parts.push(node.text);
    node.children?.forEach(walk);
  };
  walk((content as { root?: LexicalNode } | null | undefined)?.root);
  return parts.join(" ").replace(/\s+/g, " ").trim();
}

export function estimateReadingMinutes(content: unknown): number {
  const words = lexicalToPlainText(content).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
