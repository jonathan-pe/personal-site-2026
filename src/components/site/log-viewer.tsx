"use client";

import { useRef, useState } from "react";
import { cn } from "cn";

import { Button } from "@/components/ui/button";

import type { LogLines } from "./log-lines";

const logFile = "/sample-log.txt";

/**
 * Loads a whole log file as text, splits it into lines and puts only the lines
 * in view in the page, like the log views built at Apple. The file is made up,
 * by scripts/generate-sample-log.mjs.
 *
 * The part that draws the lines loads along with the log, because its library
 * would otherwise be on every job's page and most visitors don't open the log.
 */
export function LogViewer({ size = "sm" }: { size?: "sm" | "lg" }) {
  const scroller = useRef<HTMLDivElement>(null);
  const [lines, setLines] = useState<string[]>([]);
  const [status, setStatus] = useState<"closed" | "loading" | "failed" | "open">(
    "closed",
  );

  const [Lines, setLinesComponent] = useState<typeof LogLines | null>(null);
  const [rendered, setRendered] = useState(0);
  const [pastHalf, setPastHalf] = useState(false);

  async function openLog() {
    setStatus("loading");
    try {
      const [response, module] = await Promise.all([
        fetch(logFile),
        import("./log-lines"),
      ]);
      if (!response.ok) throw new Error(`Log request: ${response.status}`);
      const text = await response.text();
      setLinesComponent(() => module.LogLines);
      setLines(text.trimEnd().split("\n"));
      setStatus("open");
    } catch {
      setStatus("failed");
    }
  }

  function handleClick() {
    if (status === "open") {
      const box = scroller.current!;
      box.scrollTop = pastHalf ? 0 : box.scrollHeight;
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
          variant="key-primary"
          className="mb-1.5 h-11 px-4 text-[15px]"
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
        onScroll={({ currentTarget: box }) =>
          setPastHalf(box.scrollTop > box.scrollHeight / 2)
        }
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
        {Lines && (
          <Lines lines={lines} scroller={scroller} onRendered={setRendered} />
        )}
      </div>
      <p className="font-mono text-sm text-screen-muted">
        {rendered} of 100,000 lines rendered
      </p>
    </div>
  );
}
