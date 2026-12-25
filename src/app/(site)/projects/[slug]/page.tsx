import { ViewTransition } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { cn } from "cn";

import { DetailPage, Fact, ListSection } from "@/components/site/detail-page";
import { ExternalLink } from "@/components/site/external-link";
import { plainText } from "@/components/site/markdown";
import { ProjectArt } from "@/components/site/project-art";
import { buttonVariants } from "@/components/ui/button";
import { getProject, getProjects } from "@/content";
import { statusLabel } from "@/content/format";
import { pageMetadata } from "@/content/metadata";

export const ensureStatic = "navigation";
// Waits for the slug before showing anything, so unknown projects return a 404.
export const instant = false;

export async function generateStaticParams() {
  return (await getProjects()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const project = await getProject((await params).slug);
  if (!project) return {};
  return pageMetadata({
    path: `/projects/${project.slug}`,
    title: project.title,
    description: plainText(project.summary),
    seo: project.seo,
  });
}

export default async function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const project = await getProject((await params).slug);
  if (!project) notFound();

  const { liveUrl, repositories, images } = project;
  const key = "key h-12 border-0 px-5 text-base";

  return (
    <DetailPage
      back={{ href: "/#projects", label: "All projects" }}
      banner={
        // Same name as the tile on the home page, which grows into this.
        <ViewTransition
          name={`art-${project.slug}`}
          share="art art-open"
          default="none"
        >
          <ProjectArt
            project={{ slug: project.slug, title: project.title }}
            className="h-[190px] md:h-[280px]"
          />
        </ViewTransition>
      }
      title={project.title}
      summary={project.summary}
      facts={
        <>
          {project.status && (
            <Fact label="Status">{statusLabel(project.status)}</Fact>
          )}
          {project.tech.length > 0 && (
            <Fact label="Built with">{project.tech.join(", ")}</Fact>
          )}
          {(liveUrl || repositories.length > 0) && (
            <div className="flex flex-wrap gap-x-3 gap-y-4 pt-4 pb-5">
              {liveUrl && (
                <ExternalLink
                  href={liveUrl}
                  className={cn(
                    buttonVariants(),
                    key,
                    "key-primary hover:bg-primary",
                  )}
                >
                  Open the site
                </ExternalLink>
              )}
              {repositories.map(({ name, url }) => (
                <ExternalLink
                  key={url}
                  href={url}
                  className={cn(buttonVariants({ variant: "secondary" }), key)}
                >
                  {repositories.length > 1 && name
                    ? `${name} code`
                    : "View the code"}
                </ExternalLink>
              ))}
            </div>
          )}
        </>
      }
    >
      <ListSection title="What it does" items={project.features} />
      {images.length > 0 && (
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] gap-4">
          {images.map((image) => (
            // Sanity already resizes and compresses these.
            <Image
              key={image.src}
              {...image}
              alt={image.alt}
              unoptimized
              className="h-auto w-full rounded-xl"
            />
          ))}
        </div>
      )}
      <ListSection title="What was hard" items={project.challenges} />
      <ListSection title="What I learned" items={project.learnings} />
    </DetailPage>
  );
}
