"use client";

import { type RefObject, useEffect } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";

const lineHeight = 24;

/** The lines of a log that are in view in its scroll box. */
export function LogLines({
  lines,
  scroller,
  onRendered,
}: {
  lines: string[];
  scroller: RefObject<HTMLElement | null>;
  /** Told how many lines are in the page. */
  onRendered: (count: number) => void;
}) {
  // The rule warns that React Compiler skips this component, which is fine here:
  // nothing from the virtualizer is passed to a memoized component.
  // eslint-disable-next-line react-hooks/incompatible-library
  const virtualizer = useVirtualizer({
    count: lines.length,
    getScrollElement: () => scroller.current,
    estimateSize: () => lineHeight,
    overscan: 4,
  });
  const rows = virtualizer.getVirtualItems();

  useEffect(() => onRendered(rows.length), [onRendered, rows.length]);

  return (
    <div className="relative" style={{ height: virtualizer.getTotalSize() }}>
      {rows.map((row) => (
        <div
          key={row.key}
          className="absolute top-0 left-0 h-6 px-3 whitespace-pre"
          style={{ transform: `translateY(${row.start}px)` }}
        >
          <span className="text-screen-muted">
            {String(row.index + 1).padStart(6, "0")}
          </span>
          {`  ${lines[row.index]}`}
        </div>
      ))}
    </div>
  );
}
