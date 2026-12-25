"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const sections = [
  { label: "Work", href: "/#work", pages: "/work/" },
  { label: "Projects", href: "/#projects", pages: "/projects/" },
];

/** Each one lights this many ms after the one before it. */
const lightDelays = [0, 35, 70, 105];

/** Header links. A section's lights stay on while one of its pages is open. */
export function SiteNav() {
  const pathname = usePathname();

  return sections.map(({ label, href, pages }) => (
    <Link
      key={href}
      href={href}
      aria-current={pathname.startsWith(pages) ? "true" : undefined}
      className="group/nav grid gap-1.25 rounded-md pt-2 pb-1.5 font-medium outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-offset-4 focus-visible:ring-offset-background"
    >
      {label}
      <span aria-hidden="true" className="grid h-1.25 grid-cols-4 gap-0.75">
        {lightDelays.map((delay) => (
          <span
            key={delay}
            style={{ transitionDelay: `${delay}ms` }}
            className="rounded-[2px] bg-nav-light-off transition-colors duration-60 group-hover/nav:bg-primary group-active/nav:bg-primary group-aria-[current]/nav:bg-primary motion-reduce:transition-none"
          />
        ))}
      </span>
    </Link>
  ));
}
