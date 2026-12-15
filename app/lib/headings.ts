// Markdown 見出しから目次とアンカー用の id を作るための共通ヘルパー。
// 目次(extractHeadings)と本文の見出し(slugifyHeading)で同じ id になるようにしている。

export interface Heading {
  level: 2 | 3;
  text: string;
  id: string;
}

export function slugifyHeading(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .replace(/[\s　]+/g, "-")
    .replace(/[^\p{L}\p{N}_-]/gu, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

// 見出し行の中のインライン記法(強調・コード・リンク)を外して、表示されるテキストだけにする。
function stripInlineMarkdown(text: string): string {
  return text
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[*_`~]/g, "")
    .trim();
}

export function extractHeadings(markdown: string): Heading[] {
  const headings: Heading[] = [];
  let inFence = false;

  for (const line of markdown.split("\n")) {
    if (/^\s*(```|~~~)/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;

    const match = /^(#{2,3})\s+(.+?)\s*#*\s*$/.exec(line);
    if (!match) continue;

    const text = stripInlineMarkdown(match[2]);
    const id = slugifyHeading(text);
    if (!id) continue;

    headings.push({ level: match[1].length as 2 | 3, text, id });
  }

  return headings;
}
