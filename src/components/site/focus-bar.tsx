import { cn } from "cn";

import { focusLabel } from "@/content/format";

const segments = 20;

/** A light meter of how much of a job was frontend. The rest was backend. */
export function FocusBar({
  frontendShare,
  className,
}: {
  frontendShare: number;
  className?: string;
}) {
  const lit = Math.round((frontendShare / 100) * segments);

  return (
    <span
      role="img"
      aria-label={focusLabel(frontendShare)}
      className={cn(
        "flex h-6 w-full gap-0.5 rounded-md bg-screen p-1.5",
        className,
      )}
    >
      {Array.from({ length: segments }, (_, i) => (
        <span
          key={i}
          className={cn(
            "flex-1 rounded-[2px]",
            i < lit ? "bg-primary" : "bg-led-off",
          )}
        />
      ))}
    </span>
  );
}
