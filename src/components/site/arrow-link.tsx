import type { ComponentProps } from "react";
import Link from "next/link";
import { cn } from "cn";
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";

/** A link to another page of the site, with a small arrow key that presses. */
export function ArrowLink({
  direction = "forward",
  className,
  children,
  ...props
}: ComponentProps<typeof Link> & { direction?: "back" | "forward" }) {
  const Arrow = direction === "back" ? ArrowLeftIcon : ArrowRightIcon;

  return (
    <Link
      className={cn(
        // The accordion underlines every link inside it, hence the "!".
        "group/arrow inline-flex min-h-11 items-center gap-3 self-start rounded-lg text-base font-medium no-underline! outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn(
          "mb-1 grid h-8 w-8.5 shrink-0 place-items-center rounded-[10px] bg-secondary text-secondary-foreground shadow-[0_4px_0_var(--key-side)] transition-[translate,box-shadow,background-color] duration-70 motion-reduce:transition-none",
          "group-hover/arrow:translate-y-px group-hover/arrow:bg-primary group-hover/arrow:text-primary-foreground group-hover/arrow:shadow-[0_3px_0_var(--primary-side)]",
          "group-active/arrow:translate-y-[3px] group-active/arrow:bg-primary group-active/arrow:text-primary-foreground group-active/arrow:shadow-[0_1px_0_var(--primary-side)]",
          direction === "forward" && "order-last",
        )}
      >
        <Arrow className="size-4" />
      </span>
      <span>{children}</span>
    </Link>
  );
}
