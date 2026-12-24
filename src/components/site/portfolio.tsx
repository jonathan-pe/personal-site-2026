"use client";

import { useState } from "react";

import { filterTech } from "@/content/site";
import type { Job, Project } from "@/content/types";

import { ProjectGallery } from "./project-gallery";
import { TechFilter } from "./tech-filter";
import { WorkTable } from "./work-table";

/** The home page's work table and project gallery, sharing one filter. */
export function Portfolio({
  jobs,
  projects,
}: {
  jobs: Job[];
  projects: Project[];
}) {
  const [tech, setTech] = useState<string | null>(null);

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

  const matches = (item: Job | Project) =>
    tech === null || item.tech.includes(tech);
  const shownJobs = jobs.filter(matches);
  const shownProjects = projects.filter(matches);

  return (
    <>
      <section className="flex flex-col gap-3">
        <h2 className="font-medium text-muted-foreground">
          Filter everything by what it was built with
        </h2>
        <TechFilter options={options} selected={tech} onSelect={setTech} />
      </section>
      <section id="work" className="flex scroll-mt-6 flex-col gap-3.5">
        <h2 className="text-[26px] font-semibold">Work</h2>
        {shownJobs.length > 0 ? (
          <WorkTable jobs={shownJobs} />
        ) : (
          <p className="text-[17px]">No jobs used {tech}.</p>
        )}
      </section>
      <section id="projects" className="flex scroll-mt-6 flex-col gap-4">
        <h2 className="text-[26px] font-semibold">Projects</h2>
        {shownProjects.length > 0 ? (
          <ProjectGallery projects={shownProjects} />
        ) : (
          <p className="text-[17px]">No projects use {tech}.</p>
        )}
      </section>
    </>
  );
}
