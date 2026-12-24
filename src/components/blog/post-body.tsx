type Block =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] };

/**
 * Minimal renderer for the light markdown subset used by blog content:
 * blank-line separated paragraphs, "## " headings and "- " bullet lists.
 */
function parseContent(content: string): Block[] {
  const blocks: Block[] = [];
  const paragraphs: string[] = [];
  const list: string[] = [];

  const flushParagraph = () => {
    if (paragraphs.length === 0) return;
    blocks.push({ type: "paragraph", text: paragraphs.join(" ") });
    paragraphs.length = 0;
  };
  const flushList = () => {
    if (list.length === 0) return;
    blocks.push({ type: "list", items: [...list] });
    list.length = 0;
  };
  const flushAll = () => {
    flushParagraph();
    flushList();
  };

  for (const rawLine of content.replace(/\r\n/g, "\n").split("\n")) {
    const line = rawLine.trim();
    if (!line) {
      flushAll();
      continue;
    }
    if (line.startsWith("## ")) {
      flushAll();
      blocks.push({ type: "heading", text: line.slice(3).trim() });
      continue;
    }
    if (line.startsWith("- ")) {
      flushParagraph();
      list.push(line.slice(2).trim());
      continue;
    }
    flushList();
    paragraphs.push(line);
  }
  flushAll();
  return blocks;
}

export function PostBody({ content }: { content: string }) {
  const blocks = parseContent(content);

  return (
    <div className="space-y-6">
      {blocks.map((block, index) => {
        const key = `${block.type}-${index}`;
        if (block.type === "heading") {
          return (
            <h2 key={key} className="font-heading pt-4 text-2xl leading-snug text-navy md:text-[1.75rem]">
              {block.text}
            </h2>
          );
        }
        if (block.type === "list") {
          return (
            <ul key={key} className="space-y-3">
              {block.items.map((item, itemIndex) => (
                <li key={itemIndex} className="flex gap-3 text-base leading-8 text-foreground/85">
                  <span aria-hidden className="mt-3.5 size-2 shrink-0 rounded-full bg-sky" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          );
        }
        return (
          <p key={key} className="text-base leading-9 text-foreground/85">
            {block.text}
          </p>
        );
      })}
    </div>
  );
}
