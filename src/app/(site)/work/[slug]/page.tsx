import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { DetailPage, Fact, ListSection } from "@/components/site/detail-page";
import { FocusBar } from "@/components/site/focus-bar";
import { JobDemo } from "@/components/site/job-demo";
import { plainText } from "@/components/site/markdown";
import { getJob, getJobs } from "@/content";
import { focusLabel, jobDates } from "@/content/format";
import { pageMetadata } from "@/content/metadata";
import { jobPath } from "@/content/paths";

export const ensureStatic = "navigation";
// Waits for the slug before showing anything, so unknown jobs return a 404.
export const instant = false;

export async function generateStaticParams() {
  return (await getJobs()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const job = await getJob((await params).slug);
  if (!job) return {};
  return pageMetadata({
    path: jobPath(job.slug),
    title: `${job.role} at ${job.company}`,
    description: job.summary ? plainText(job.summary) : undefined,
    seo: job.seo,
  });
}

export default async function JobPage({ params }: PageProps<"/work/[slug]">) {
  const job = await getJob((await params).slug);
  if (!job) notFound();

  return (
    <DetailPage
      back={{ href: "/#work", label: "All work" }}
      banner={<JobDemo slug={job.slug} size="lg" />}
      title={job.company}
      summary={job.summary}
      facts={
        <>
          <Fact label="Role">{job.role}</Fact>
          <Fact label="Dates">
            <span className="font-mono text-[15px]">{jobDates(job)}</span>
          </Fact>
          {job.frontendShare !== null && (
            <Fact label="Focus">
              <FocusBar frontendShare={job.frontendShare} className="h-8" />
              <span aria-hidden="true" className="font-mono text-[15px]">
                {focusLabel(job.frontendShare)}
              </span>
            </Fact>
          )}
          {job.tech.length > 0 && (
            <Fact label="Built with">{job.tech.join(", ")}</Fact>
          )}
        </>
      }
    >
      <ListSection title="What I did" items={job.highlights} />
      <ListSection title="What was hard" items={job.challenges} />
      <ListSection title="What I learned" items={job.learnings} />
    </DetailPage>
  );
}
