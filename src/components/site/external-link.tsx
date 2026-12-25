/** For links inside text. */
export const textLink = "font-medium underline underline-offset-3";

/** A link to another site. Opens in a new tab so visitors keep this one. */
export function ExternalLink({
  children,
  ...props
}: Omit<React.ComponentProps<"a">, "target" | "rel">) {
  return (
    <a {...props} target="_blank" rel="noopener">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
