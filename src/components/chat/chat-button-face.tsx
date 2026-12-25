const eyes = (
  <g className="group-data-popup-open/button:hidden" fill="#eef2f0">
    <rect x="20" y="17" width="8" height="18" rx="4" />
    <rect x="36" y="17" width="8" height="18" rx="4" />
  </g>
);

// The same smile the hero gadget makes when it's pressed.
const smile = (
  <path
    d="M18.5 25a5.5 5.5 0 0 1 11 0M34.5 25a5.5 5.5 0 0 1 11 0M27.5 32a5 5 0 0 0 9 0"
    className="hidden group-data-popup-open/button:inline"
    fill="none"
    stroke="#eef2f0"
    strokeWidth="3"
    strokeLinecap="round"
  />
);

const screen = <rect x="8" y="8" width="48" height="36" rx="10" fill="#131816" />;

/**
 * Turns the green chat button into the little gadget from gadget-icon.tsx. The
 * button is its body, so only the parts on top are drawn. Phones get the whole
 * gadget; wider screens get its face next to the label.
 */
export function ChatButtonFace() {
  return (
    <>
      <svg viewBox="0 0 64 60" aria-hidden="true" className="size-full md:hidden">
        {screen}
        {eyes}
        {smile}
        <circle cx="14" cy="52" r="3" className="fill-primary-side" />
        <rect x="38" y="50" width="16" height="4" rx="2" className="fill-primary-side" />
      </svg>
      <svg viewBox="8 8 48 36" aria-hidden="true" className="size-9 max-md:hidden">
        {screen}
        {eyes}
        {smile}
      </svg>
    </>
  );
}
