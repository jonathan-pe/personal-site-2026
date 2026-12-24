import { cn } from "cn";

import type { Project } from "@/content/types";

import { FiveOClockCity } from "./five-oclock-city";

function StreakArt() {
  const size = "size-[17px] shrink-0 @[10rem]:size-[30px] @[30rem]:size-12";
  return (
    <span className="flex justify-center gap-[3px] @[10rem]:gap-1.5 @[30rem]:gap-3">
      {[0, 1, 2, 3].map((i) => (
        <svg key={i} viewBox="0 0 30 30" className={size} fill="none">
          <circle cx="15" cy="15" r="14" className="fill-primary-foreground" />
          <path
            d="M9 15.5l4 4 8-9"
            className="stroke-primary"
            strokeWidth="2.6"
          />
        </svg>
      ))}
      <svg viewBox="0 0 30 30" className={size} fill="none">
        <circle
          cx="15"
          cy="15"
          r="13"
          className="stroke-primary-foreground"
          strokeWidth="2"
          strokeDasharray="4 4"
        />
      </svg>
    </span>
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
  pulse: { background: "bg-primary", Art: StreakArt },
  "5-oclock-somewhere": { background: "bg-screen", Art: FiveOClockCity },
  kinshipr: { background: "bg-secondary", Art: FriendsArt },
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
