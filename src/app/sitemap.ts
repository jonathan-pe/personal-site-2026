import type { MetadataRoute } from "next";

import { getJobs, getProjects } from "@/content";
import { site } from "@/content/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [jobs, projects] = await Promise.all([getJobs(), getProjects()]);

  return [
    { url: site.url },
    ...jobs.map((job) => ({ url: `${site.url}/work/${job.slug}` })),
    ...projects.map((project) => ({
      url: `${site.url}/projects/${project.slug}`,
    })),
  ];
}
