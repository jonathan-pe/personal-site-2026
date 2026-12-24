import { defineQuery } from "next-sanity";
import { cacheLife } from "next/cache";

import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";

import { bundledJobs, bundledProjects } from "./bundled";
import type { Job, Project } from "./types";

// Edits published in Sanity show up on the site within about five minutes.
const contentLife = { stale: 300, revalidate: 300 };

// Set CONTENT_SOURCE=bundled to work without a connection to Sanity.
const useBundled = process.env.CONTENT_SOURCE === "bundled";

const jobsQuery = defineQuery(`
  *[_type == "job" && defined(slug.current)] | order(startDate desc) {
    "slug": slug.current,
    company,
    role,
    startDate,
    endDate,
    frontendShare,
    summary,
    "highlights": coalesce(highlights, []),
    "challenges": coalesce(challenges, []),
    "learnings": coalesce(learnings, []),
    "tech": coalesce(tech, []),
    seo { title, description }
  }
`);

const projectsQuery = defineQuery(`
  *[_type == "project" && defined(slug.current)] | order(featured desc, title asc) {
    "slug": slug.current,
    title,
    summary,
    status,
    liveUrl,
    "repositories": coalesce(repositories[] { name, url }, []),
    "images": coalesce(images[defined(asset)] {
      asset,
      crop,
      hotspot,
      "alt": coalesce(alt, ""),
      "width": asset->metadata.dimensions.width,
      "height": asset->metadata.dimensions.height
    }, []),
    "features": coalesce(features, []),
    "challenges": coalesce(challenges, []),
    "learnings": coalesce(learnings, []),
    "tech": coalesce(tech, []),
    seo { title, description }
  }
`);

type SanityProject = Omit<Project, "images"> & {
  images: {
    asset: { _ref: string };
    alt: string;
    width: number;
    height: number;
  }[];
};

/** Newest first. Uses the bundled jobs until some are published in Sanity. */
export async function getJobs(): Promise<Job[]> {
  "use cache";
  cacheLife(contentLife);

  if (useBundled) return bundledJobs;
  const jobs = await client.fetch<Job[]>(jobsQuery);
  return jobs.length > 0 ? jobs : bundledJobs;
}

/** Featured first. Uses the bundled projects until some are published in Sanity. */
export async function getProjects(): Promise<Project[]> {
  "use cache";
  cacheLife(contentLife);

  if (useBundled) return bundledProjects;
  const projects = await client.fetch<SanityProject[]>(projectsQuery);
  if (projects.length === 0) return bundledProjects;

  return projects.map((project) => ({
    ...project,
    images: project.images.map((image) => ({
      src: urlFor(image).width(1200).fit("max").auto("format").url(),
      alt: image.alt,
      width: image.width,
      height: image.height,
    })),
  }));
}

export async function getJob(slug: string) {
  return (await getJobs()).find((job) => job.slug === slug);
}

export async function getProject(slug: string) {
  return (await getProjects()).find((project) => project.slug === slug);
}
