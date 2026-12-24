"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronRightIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Toggle } from "@/components/ui/toggle";

export type FilterOption = {
  /** null is the "Everything" option. */
  tech: string | null;
  count: number;
};

export function TechFilter({
  options,
  selected,
  onSelect,
}: {
  options: FilterOption[];
  selected: string | null;
  onSelect: (tech: string | null) => void;
}) {
  const row = useRef<HTMLDivElement>(null);
  const [hasMore, setHasMore] = useState(true);

  const measure = () => {
    const el = row.current;
    if (el) setHasMore(el.scrollLeft + el.clientWidth < el.scrollWidth - 12);
  };

  useEffect(() => {
    if (!row.current) return;
    const observer = new ResizeObserver(measure);
    observer.observe(row.current);
    return () => observer.disconnect();
  }, []);

  const showMore = () => {
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.current?.scrollBy({ left: 220, behavior: calm ? "auto" : "smooth" });
  };

  return (
    <div className="relative">
      <div
        ref={row}
        role="group"
        aria-label="Built with"
        onScroll={measure}
        className="flex gap-3 pb-4 max-md:-mx-4 max-md:overflow-x-auto max-md:px-4 max-md:pt-1 max-md:[scrollbar-width:none] md:flex-wrap"
      >
        {options.map(({ tech, count }) => (
          <Toggle
            key={tech ?? "everything"}
            pressed={selected === tech}
            onPressedChange={(pressed) => onSelect(pressed ? tech : null)}
            className="key h-12 shrink-0 bg-secondary px-4 text-base hover:bg-secondary aria-pressed:key-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
          >
            {tech ?? "Everything"}
            <span className="ml-1 font-mono text-[15px]">{count}</span>
          </Toggle>
        ))}
      </div>
      {hasMore && (
        <div className="pointer-events-none absolute -inset-y-1 -right-4 flex w-26 items-center justify-end pb-3 bg-linear-to-r from-transparent to-background to-50% pr-3 md:hidden">
          <Button
            variant="secondary"
            aria-label="Show more filters"
            onClick={showMore}
            className="pointer-events-auto key size-11 border-0"
          >
            <ChevronRightIcon />
          </Button>
        </div>
      )}
    </div>
  );
}
