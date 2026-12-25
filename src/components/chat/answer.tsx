import { memo } from "react";
import Link from "next/link";

import { ExternalLink, textLink } from "@/components/site/external-link";

/** Turns **bold** and [links](/work/apple) into elements. */
function inline(text: string, onNavigate: () => void) {
  return text
    .split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^\s)]+\)|[\w.+-]+@[\w-]+(?:\.[\w-]+)+)/)
    .map((part, index) => {
      const bold = part.match(/^\*\*([^*]+)\*\*$/);
      if (bold) return <strong key={index}>{inline(bold[1], onNavigate)}</strong>;

      // The model often writes the address without making it a link.
      const [, label, href] = /^[\w.+-]+@[\w.-]+$/.test(part)
        ? [part, part, `mailto:${part}`]
        : (part.match(/^\[([^\]]+)\]\(([^\s)]+)\)$/) ?? []);
      if (!href) return part;

      if (/^\/(?!\/)/.test(href)) {
        return (
          <Link key={index} href={href} className={textLink} onClick={onNavigate}>
            {label}
          </Link>
        );
      }
      if (href.startsWith("mailto:")) {
        return (
          <a key={index} href={href} className={textLink}>
            {label}
          </a>
        );
      }
      if (href.startsWith("https://")) {
        return (
          <ExternalLink key={index} href={href} className={textLink}>
            {label}
          </ExternalLink>
        );
      }
      return label;
    });
}

/**
 * Shows the small part of Markdown the bot is told to use. The text comes from
 * a model, so it's never treated as HTML. Memoized, so earlier answers stay as
 * they are while the visitor types or a new one arrives.
 */
export const Answer = memo(function Answer({
  text,
  onNavigate,
}: {
  text: string;
  onNavigate: () => void;
}) {
  const blocks: { bullets: boolean; lines: string[] }[] = [];
  let startNew = true;
  for (const line of text.split("\n")) {
    if (!line.trim()) {
      startNew = true;
      continue;
    }
    const bullet = line.match(/^\s*[-*•]\s+(.*)$/);
    const last = blocks.at(-1);
    if (last && last.bullets === !!bullet && (bullet || !startNew)) {
      last.lines.push(bullet ? bullet[1] : line);
    } else {
      blocks.push({ bullets: !!bullet, lines: [bullet ? bullet[1] : line] });
    }
    startNew = false;
  }

  return (
    <div className="flex flex-col gap-2.5 wrap-anywhere">
      {blocks.map((block, index) =>
        block.bullets ? (
          <ul key={index} className="flex list-disc flex-col gap-1 pl-5">
            {block.lines.map((line, i) => (
              <li key={i}>{inline(line, onNavigate)}</li>
            ))}
          </ul>
        ) : (
          <p key={index}>{inline(block.lines.join(" "), onNavigate)}</p>
        ),
      )}
    </div>
  );
});
