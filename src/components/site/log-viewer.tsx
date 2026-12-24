"use client";

import { useRef, useState } from "react";
import { cn } from "cn";

import { Button } from "@/components/ui/button";

const lineCount = 100_000;
const lineHeight = 24;
const messages = [
  "epoch started",
  "batch loaded",
  "checkpoint saved",
  "worker ready",
  "cache hit",
  "metrics flushed",
  "retrying shard",
  "shard complete",
];

function sampleLine(n: number) {
  const message = messages[(n * 7 + (n >> 3)) % messages.length];
  return `${message}  worker=${(n * 13) % 32}  ${((n * 37) % 480) + 12}ms`;
}

/**
 * A log of 100,000 made-up lines that only renders the few in view, like the
 * log views built at Apple.
 */
export function LogViewer({ size = "sm" }: { size?: "sm" | "lg" }) {
  const scroller = useRef<HTMLDivElement>(null);
  const [top, setTop] = useState(0);

  const visible = size === "lg" ? 12 : 8;
  const first = Math.max(
    0,
    Math.min(lineCount - visible, Math.floor(top / lineHeight)),
  );
  const pastHalf = first > lineCount / 2;

  return (
    <div className="flex min-w-0 flex-col gap-3 rounded-xl bg-screen p-4 text-screen-foreground">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <span className="text-[17px] font-semibold">
          Try it: scroll 100,000 sample log lines
        </span>
        <Button
          className="key key-primary mb-1.5 h-11 border-0 px-4 text-[15px] hover:bg-primary"
          onClick={() =>
            scroller.current?.scrollTo({
              top: pastHalf ? 0 : lineCount * lineHeight,
            })
          }
        >
          {pastHalf ? "Back to line 1" : "Jump to the last line"}
        </Button>
      </div>
      <div
        ref={scroller}
        role="region"
        aria-label="Sample log"
        tabIndex={0}
        onScroll={(event) => setTop(event.currentTarget.scrollTop)}
        className={cn(
          "overflow-x-hidden overflow-y-auto rounded-lg bg-screen-foreground/5 font-mono text-sm leading-6 outline-none focus-visible:ring-3 focus-visible:ring-primary",
          size === "lg" ? "h-66" : "h-42",
        )}
      >
        <div className="relative" style={{ height: lineCount * lineHeight }}>
          <div
            className="absolute inset-x-0"
            style={{ top: first * lineHeight }}
          >
            {Array.from({ length: visible }, (_, i) => first + i + 1).map(
              (n) => (
                <div key={n} className="h-6 px-3 whitespace-pre">
                  <span className="text-screen-muted">
                    {String(n).padStart(6, "0")}
                  </span>
                  {`  ${sampleLine(n)}`}
                </div>
              ),
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
