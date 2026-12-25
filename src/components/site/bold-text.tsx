/** Shows **words** typed in a plain Sanity text field in bold. */
export function BoldText({ children }: { children: string }) {
  // Splitting on a capture group puts the bold parts at the odd positions.
  return children
    .split(/\*\*(\S|\S.*?\S)\*\*/)
    .map((part, i) =>
      i % 2 === 1 ? (
        <strong key={i} className="font-semibold">
          {part}
        </strong>
      ) : (
        part
      ),
    );
}
