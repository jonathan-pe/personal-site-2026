import Link from "next/link";

import { BoldText } from "@/components/site/bold-text";

/** The layout shared by each job's page and each project's page. */
export function DetailPage({
  back,
  banner,
  title,
  summary,
  facts,
  children,
}: {
  back: { href: string; label: string };
  banner?: React.ReactNode;
  title: string;
  summary: string | null;
  facts: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="flex flex-col gap-5">
        <Link
          href={back.href}
          className="self-start py-2.5 underline underline-offset-3"
        >
          {back.label}
        </Link>
        {banner}
        <h1 className="mt-3 text-[clamp(40px,5.6vw,68px)] leading-[1.04] font-medium tracking-[-0.045em] text-balance">
          {title}
        </h1>
        {summary && (
          <p className="max-w-[680px] text-[21px] leading-normal">{summary}</p>
        )}
      </div>
      <div className="flex flex-col gap-10 md:flex-row-reverse md:items-start md:gap-12 lg:gap-16">
        <aside
          aria-label="At a glance"
          className="mb-2.5 rounded-[20px] border bg-card px-6 py-2 shadow-[0_10px_0_var(--key-side)] text-card-foreground md:w-72 md:shrink-0 lg:w-88"
        >
          {facts}
        </aside>
        <div className="flex min-w-0 flex-1 flex-col gap-9">{children}</div>
      </div>
    </>
  );
}

export function Fact({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1 border-b py-4 last:border-b-0">
      <span className="text-[15px] text-muted-foreground">{label}</span>
      <div className="flex flex-col gap-2 text-[17px] leading-normal">
        {children}
      </div>
    </div>
  );
}

/** Leaves itself out when there is nothing to list. */
export function ListSection({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  if (items.length === 0) return null;
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-2xl font-semibold">{title}</h2>
      <ul className="flex list-disc flex-col gap-2 pl-5 text-lg leading-normal">
        {items.map((item) => (
          <li key={item}>
            <BoldText>{item}</BoldText>
          </li>
        ))}
      </ul>
    </section>
  );
}
