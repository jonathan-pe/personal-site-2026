/** The site's icon. Keep it the same as src/app/icon.svg. */
export function GadgetIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <rect y="4" width="64" height="60" rx="16" className="fill-primary-side" />
      <rect width="64" height="60" rx="16" className="fill-primary" />
      <rect x="8" y="8" width="48" height="36" rx="10" fill="#131816" />
      <rect x="20" y="17" width="8" height="18" rx="4" fill="#eef2f0" />
      <rect x="36" y="17" width="8" height="18" rx="4" fill="#eef2f0" />
      <circle cx="14" cy="52" r="3" className="fill-primary-side" />
      <rect x="38" y="50" width="16" height="4" rx="2" className="fill-primary-side" />
    </svg>
  );
}
