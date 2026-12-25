import { ViewTransition } from "react";
import Link from "next/link";
import { cn } from "cn";

import { statusLabel } from "@/content/format";
import { projectPath } from "@/content/paths";
import type { ProjectTile } from "@/content/types";

import { ProjectArt } from "./project-art";
import { projectItem } from "./reshuffle-items";

export function ProjectGallery({ projects }: { projects: ProjectTile[] }) {
  return (
    <ul
      data-reshuffle="projects"
      className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,250px),1fr))] gap-x-6 gap-y-7"
    >
      {projects.map((project) => (
        <li key={project.slug} data-item={projectItem(project)} data-tile>
          <Link
            href={projectPath(project.slug)}
            prefetch={true}
            className="group flex gap-4 rounded-[22px] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 max-md:items-center md:flex-col md:gap-3"
          >
            <ViewTransition
              name={`art-${project.slug}`}
              share="art art-close"
              default="none"
            >
              <ProjectArt
                project={project}
                className="size-29 shrink-0 rounded-[22px] md:h-[170px] md:w-full"
              />
            </ViewTransition>
            <span className="flex min-w-0 flex-col gap-1">
              <span className="text-[19px] font-semibold tracking-tight group-hover:underline">
                {project.title}
              </span>
              <span className="text-base text-muted-foreground">{project.summary}</span>
              {project.status && (
                <span className="flex items-center gap-2 text-[15px]">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "size-2 rounded-full",
                      project.status === "live"
                        ? "bg-mark"
                        : "border-2 border-muted-foreground",
                    )}
                  />
                  {statusLabel(project.status)}
                </span>
              )}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
