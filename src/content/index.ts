import { defineQuery } from "next-sanity";
import { cacheLife } from "next/cache";

import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";

import { bundledJobs, bundledProjects } from "./bundled";
import type { Job, Project, ProjectImage, Seo } from "./types";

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
    seo { title, description, image { asset, crop, hotspot } }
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
    seo { title, description, image { asset, crop, hotspot } }
  }
`);

type SanityImage = {
  asset?: { _ref: string } | null;
  crop?: { top: number; bottom: number; left: number; right: number } | null;
};

type SanitySeo = Omit<Seo, "image"> & { image: SanityImage | null };

type SanityJob = Omit<Job, "seo"> & { seo: SanitySeo | null };

type SanityProject = Omit<Project, "images" | "seo"> & {
  images: (SanityImage & { alt: string; width: number; height: number })[];
  seo: SanitySeo | null;
};

function readSeo(seo: SanitySeo | null): Seo | null {
  if (!seo) return null;
  return {
    ...seo,
    // The size that sites showing a shared link ask for.
    image: seo.image?.asset
      ? urlFor(seo.image).width(1200).height(630).url()
      : null,
  };
}

function readImage({
  alt,
  width,
  height,
  ...image
}: SanityProject["images"][number]): ProjectImage {
  const { top, bottom, left, right } = image.crop ?? {
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  };
  return {
    src: urlFor(image).width(1200).fit("max").auto("format").url(),
    alt,
    // The size after the crop, so the page keeps the right space for it.
    width: Math.round(width * (1 - left - right)),
    height: Math.round(height * (1 - top - bottom)),
  };
}

/** Newest first. Uses the bundled jobs until some are published in Sanity. */
export async function getJobs(): Promise<Job[]> {
  "use cache";
  cacheLife(contentLife);

  if (useBundled) return bundledJobs;
  const jobs = await client.fetch<SanityJob[]>(jobsQuery);
  if (jobs.length === 0) return bundledJobs;

  return jobs.map((job) => ({ ...job, seo: readSeo(job.seo) }));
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
    images: project.images.map(readImage),
    seo: readSeo(project.seo),
  }));
}

export async function getJob(slug: string) {
  return (await getJobs()).find((job) => job.slug === slug);
}

export async function getProject(slug: string) {
  return (await getProjects()).find((project) => project.slug === slug);
}
