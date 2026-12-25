"use client";

import { memo, type ReactNode, useMemo, useState } from "react";

import { filterTech } from "@/content/site";
import type { JobRow, ProjectTile } from "@/content/types";

import { ProjectGallery } from "./project-gallery";
import { TechFilter } from "./tech-filter";
import { useReshuffle } from "./use-reshuffle";
import { WorkTable } from "./work-table";

// Pressing a filter key renders twice: once for the key, once for what's shown.
// These only take part in the second, which keeps the key press quick.
const Work = memo(WorkTable);
const Gallery = memo(ProjectGallery);

const matching = <T extends JobRow | ProjectTile>(items: T[], tech: string | null) =>
  items.filter((item) => tech === null || item.tech.includes(tech));

/** The home page's work table and project gallery, sharing one filter. */
export function Portfolio({
  jobs,
  highlights,
  projects,
}: {
  jobs: JobRow[];
  highlights: Record<string, ReactNode>;
  projects: ProjectTile[];
}) {
  // The key that's pressed changes at once. What's shown follows a moment
  // later, after the items that are leaving fade out.
  const [selected, setSelected] = useState<string | null>(null);
  const [tech, setTech] = useState<string | null>(null);
  const { root, reshuffle } = useReshuffle();

  const everything = [...jobs, ...projects];
  const options = [
    { tech: null, count: everything.length },
    ...filterTech
      .map((name) => ({
        tech: name,
        count: everything.filter((item) => item.tech.includes(name)).length,
      }))
      .filter((option) => option.count > 0),
  ];

  const shownJobs = useMemo(() => matching(jobs, tech), [jobs, tech]);
  const shownProjects = useMemo(
    () => matching(projects, tech),
    [projects, tech],
  );

  const select = (next: string | null) => {
    setSelected(next);
    const staying = new Set([
      ...matching(jobs, next).map(({ slug }) => `job-${slug}`),
      ...matching(projects, next).map(({ slug }) => `project-${slug}`),
    ]);
    void reshuffle(
      () => setTech(next),
      (id) => staying.has(id),
    );
  };

  return (
    <div ref={root} className="contents">
      <section className="flex flex-col gap-3">
        <h2 className="font-medium text-muted-foreground">
          Filter everything by what it was built with
        </h2>
        <TechFilter options={options} selected={selected} onSelect={select} />
      </section>
      <section id="work" className="flex scroll-mt-6 flex-col gap-3.5">
        <h2 className="text-[26px] font-semibold">Work</h2>
        {shownJobs.length > 0 ? (
          <Work jobs={shownJobs} highlights={highlights} />
        ) : (
          <p className="text-[17px]">No jobs used {tech}.</p>
        )}
      </section>
      <section id="projects" className="flex scroll-mt-6 flex-col gap-4">
        <h2 className="text-[26px] font-semibold">Projects</h2>
        {shownProjects.length > 0 ? (
          <Gallery projects={shownProjects} />
        ) : (
          <p className="text-[17px]">No projects use {tech}.</p>
        )}
      </section>
    </div>
  );
}
