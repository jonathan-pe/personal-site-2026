// The drawing shared by the site icon, the hero gadget and the chat button, on
// a 64 by 60 body. Its colors stay the same in both themes, so they aren't the
// theme's screen colors. src/app/icon.svg can't import these, so keep it alike.

export const gadgetLight = "#eef2f0";

/** Closed, happy eyes and a mouth. */
export const smilePath =
  "M18.5 25a5.5 5.5 0 0 1 11 0M34.5 25a5.5 5.5 0 0 1 11 0M27.5 32a5 5 0 0 0 9 0";

export function GadgetScreen() {
  return <rect x="8" y="8" width="48" height="36" rx="10" fill="#131816" />;
}

export function GadgetEyes({ className }: { className?: string }) {
  return (
    <g className={className} fill={gadgetLight}>
      <rect x="20" y="17" width="8" height="18" rx="4" />
      <rect x="36" y="17" width="8" height="18" rx="4" />
    </g>
  );
}

/** The button and speaker below the screen. */
export function GadgetControls() {
  return (
    <g className="fill-primary-side">
      <circle cx="14" cy="52" r="3" />
      <rect x="38" y="50" width="16" height="4" rx="2" />
    </g>
  );
}
