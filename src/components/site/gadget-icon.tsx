import { GadgetControls, GadgetEyes, GadgetScreen } from "./gadget-parts";

/** The site's icon. Keep it the same as src/app/icon.svg. */
export function GadgetIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <rect y="4" width="64" height="60" rx="16" className="fill-primary-side" />
      <rect width="64" height="60" rx="16" className="fill-primary" />
      <GadgetScreen />
      <GadgetEyes />
      <GadgetControls />
    </svg>
  );
}
