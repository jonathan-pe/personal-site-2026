"use client";

import { useRef, useState } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";
import { cn } from "cn";

import { Button } from "@/components/ui/button";

const logFile = "/sample-log.txt";
const lineHeight = 24;

/**
 * Loads a whole log file as text, splits it into lines and puts only the lines
 * in view in the page, like the log views built at Apple. The file is made up,
 * by scripts/generate-sample-log.mjs.
 */
export function LogViewer({ size = "sm" }: { size?: "sm" | "lg" }) {
  const scroller = useRef<HTMLDivElement>(null);
  const [lines, setLines] = useState<string[]>([]);
  const [status, setStatus] = useState<"closed" | "loading" | "failed" | "open">(
    "closed",
  );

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
  const pastHalf = (virtualizer.range?.startIndex ?? 0) > lines.length / 2;

  async function openLog() {
    setStatus("loading");
    try {
      const response = await fetch(logFile);
      if (!response.ok) throw new Error(`Log request: ${response.status}`);
      const text = await response.text();
      setLines(text.trimEnd().split("\n"));
      setStatus("open");
    } catch {
      setStatus("failed");
    }
  }

  function handleClick() {
    if (status === "open") {
      virtualizer.scrollToIndex(pastHalf ? 0 : lines.length - 1);
    } else if (status !== "loading") {
      openLog();
    }
  }

  const buttonLabel = {
    closed: "Open the log",
    loading: "Opening…",
    failed: "Try again",
    open: pastHalf ? "Back to line 1" : "Jump to the last line",
  }[status];

  return (
    <div className="flex min-w-0 flex-col gap-3 rounded-xl bg-screen p-4 text-screen-foreground">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <span className="text-[17px] font-semibold">
          Try it: scroll a 100,000-line log
        </span>
        <Button
          className="key key-primary mb-1.5 h-11 border-0 px-4 text-[15px] hover:bg-primary"
          aria-disabled={status === "loading"}
          onClick={handleClick}
        >
          {buttonLabel}
        </Button>
      </div>
      <div
        ref={scroller}
        role="region"
        aria-label="Sample log"
        tabIndex={0}
        className={cn(
          "overflow-auto rounded-lg bg-screen-foreground/5 font-mono text-sm leading-6 outline-none focus-visible:ring-3 focus-visible:ring-primary",
          size === "lg" ? "h-66" : "h-42",
        )}
      >
        {status !== "open" && (
          <p
            role="status"
            className="flex h-full items-center justify-center text-screen-muted"
          >
            {status === "failed"
              ? "The log didn't load."
              : "One text file, about 4 MB"}
          </p>
        )}
        <div
          className="relative"
          style={{ height: virtualizer.getTotalSize() }}
        >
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
      </div>
      <p className="font-mono text-sm text-screen-muted">
        {rows.length} of 100,000 lines rendered
      </p>
    </div>
  );
}
