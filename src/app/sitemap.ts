import type { MetadataRoute } from "next";

import { getJobs, getProjects } from "@/content";
import { jobPath, projectPath } from "@/content/paths";
import { site } from "@/content/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [jobs, projects] = await Promise.all([getJobs(), getProjects()]);

  return [
    { url: site.url },
    ...jobs.map((job) => ({ url: `${site.url}${jobPath(job.slug)}` })),
    ...projects.map((project) => ({
      url: `${site.url}${projectPath(project.slug)}`,
    })),
  ];
}
