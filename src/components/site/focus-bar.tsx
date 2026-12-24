import { cn } from "cn";

import { focusLabel } from "@/content/format";

const segments = 20;

function Segments({ lit }: { lit: number }) {
  return Array.from({ length: segments }, (_, i) => (
    <span
      key={i}
      className={cn(
        "flex-1 rounded-[2px]",
        i < lit ? "bg-primary" : "bg-led-off",
      )}
    />
  ));
}

/** A light meter of how much of a job was frontend. The rest was backend. */
export function FocusBar({
  frontendShare,
  fillDelay,
  className,
}: {
  frontendShare: number;
  /** Lights the segments left to right after this many ms. Off by default. */
  fillDelay?: number;
  className?: string;
}) {
  return (
    <span
      role="img"
      aria-label={focusLabel(frontendShare)}
      className={cn(
        "relative flex h-6 w-full gap-0.5 rounded-md bg-screen p-1.5",
        className,
      )}
    >
      <Segments lit={Math.round((frontendShare / 100) * segments)} />
      {fillDelay !== undefined && (
        // An unlit copy on top that wipes away. That's one animation per meter
        // instead of one per segment, and as CSS it starts with the first
        // paint, so the meter never shows lit before it fills.
        <span
          className="meter-cover absolute inset-1.5 flex gap-0.5 bg-screen"
          style={{ animationDelay: `${fillDelay}ms` }}
        >
          <Segments lit={0} />
        </span>
      )}
    </span>
  );
}
