import { cn } from "cn";

import type { Project } from "@/content/types";

import { FiveOClockCity } from "./five-oclock-city";

/** Pulse's own app icon, in its own light and dark colors. */
function PulseArt() {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className="size-18 self-center @[10rem]:size-24 @[30rem]:size-36"
    >
      <rect
        width="64"
        height="64"
        rx="18"
        className="fill-[#7e45f1] dark:fill-[#a989ff]"
      />
      <path
        d="M6 36 H20 L26 20 L33 44 L40 30 H46"
        className="stroke-white dark:stroke-[#090811]"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="46"
        cy="30"
        r="4.5"
        className="fill-[#f68c36] dark:fill-[#ff9b50]"
      />
    </svg>
  );
}

function FriendsArt() {
  return (
    <svg
      viewBox="0 0 200 80"
      className="w-full max-w-50 self-center @[30rem]:max-w-80"
    >
      <g className="stroke-secondary" strokeWidth="4">
        <circle cx="46" cy="40" r="28" className="fill-foreground" />
        <circle cx="82" cy="40" r="28" className="fill-key-side" />
        <circle cx="118" cy="40" r="28" className="fill-muted-foreground" />
        <circle cx="154" cy="40" r="28" className="fill-primary" />
      </g>
      <path
        d="M146 40h16M154 32v16"
        className="stroke-primary-foreground"
        strokeWidth="3"
      />
    </svg>
  );
}

function TinySiteArt() {
  return (
    <svg
      viewBox="0 0 200 90"
      className="w-full max-w-50 self-center @[30rem]:max-w-80"
    >
      <rect width="200" height="90" rx="8" className="fill-popover" />
      <g className="fill-foreground">
        <rect x="14" y="14" width="46" height="10" rx="5" />
        <rect x="14" y="40" width="70" height="6" rx="3" />
        <rect x="14" y="56" width="54" height="6" rx="3" />
        <rect x="14" y="72" width="62" height="6" rx="3" />
      </g>
      <g className="fill-primary">
        <rect x="120" y="40" width="66" height="6" rx="3" />
        <rect x="120" y="56" width="44" height="6" rx="3" />
        <rect x="120" y="72" width="56" height="6" rx="3" />
      </g>
    </svg>
  );
}

const art: Record<string, { background: string; Art: React.ComponentType }> = {
  pulse: { background: "bg-secondary", Art: PulseArt },
  "5-oclock-somewhere": { background: "bg-screen", Art: FiveOClockCity },
  kndro: { background: "bg-secondary", Art: FriendsArt },
  "personal-site-2025": { background: "bg-key-side dark:bg-accent", Art: TinySiteArt },
};

/**
 * Decorative picture for a project, matched by slug. New projects get their
 * first letter until someone draws them one.
 */
export function ProjectArt({
  project,
  className,
}: {
  project: Pick<Project, "slug" | "title">;
  className?: string;
}) {
  const match = Object.hasOwn(art, project.slug) ? art[project.slug] : null;

  return (
    <div
      aria-hidden="true"
      className={cn(
        "@container flex flex-col justify-center overflow-hidden rounded-xl p-2.5 md:p-5",
        match?.background ?? "bg-secondary",
        className,
      )}
    >
      {match ? (
        <match.Art />
      ) : (
        <span className="text-center text-6xl font-medium">
          {project.title.charAt(0)}
        </span>
      )}
    </div>
  );
}
