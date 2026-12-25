import type { ReactElement } from "react";
import Link from "next/link";
import { cn } from "cn";
import ReactMarkdown, { type Components } from "react-markdown";

import { ExternalLink } from "./external-link";

// Only import this from server components. The library then runs at build time
// and none of it is sent to visitors.

const linkClass = "font-medium underline underline-offset-3";

const components: Components = {
  strong: ({ children }) => (
    <strong className="font-semibold">{children}</strong>
  ),
  code: ({ children }) => (
    <code className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-[0.9em]">
      {children}
    </code>
  ),
  a: ({ href = "", children }) => {
    if (/^https?:/.test(href)) {
      return (
        <ExternalLink href={href} className={linkClass}>
          {children}
        </ExternalLink>
      );
    }
    return (
      <Link href={href} className={linkClass}>
        {children}
      </Link>
    );
  },
};

/**
 * Bold, italics, links and code for text that sits inside a paragraph or a
 * bullet. Other Markdown, such as headings, shows as plain text.
 */
export function InlineMarkdown({ children }: { children: string }) {
  return (
    <ReactMarkdown
      allowedElements={["strong", "em", "a", "code"]}
      unwrapDisallowed
      components={components}
    >
      {children}
    </ReactMarkdown>
  );
}

export function MarkdownList({
  items,
  className,
}: {
  items: string[];
  className?: string;
}) {
  return (
    <ul
      className={cn("flex list-disc flex-col gap-2 pl-5 leading-normal", className)}
    >
      {items.map((item) => (
        <li key={item}>
          <InlineMarkdown>{item}</InlineMarkdown>
        </li>
      ))}
    </ul>
  );
}

/** For places that can't show formatting, such as search descriptions. */
export function plainText(markdown: string): string {
  // With every element unwrapped, only text is left.
  const { props } = ReactMarkdown({
    children: markdown,
    allowedElements: [],
    unwrapDisallowed: true,
  }) as ReactElement<{ children?: string | string[] }>;
  return [props.children].flat().join("");
}
