import type { Metadata } from "next";

import { Gadget } from "@/components/site/gadget";
import { MarkdownList, plainText } from "@/components/site/markdown";
import { Portfolio } from "@/components/site/portfolio";
import { getJobs, getProjects } from "@/content";
import { site } from "@/content/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export const ensureStatic = "navigation";

export default async function HomePage() {
  const [jobs, projects] = await Promise.all([getJobs(), getProjects()]);

  return (
    <>
      <section className="mt-1 flex flex-col-reverse items-start gap-7 md:mt-5 md:mb-5 md:flex-row md:items-center md:justify-between md:gap-12">
        <div className="flex flex-col gap-3.5 md:gap-6">
          {/* The J's hook starts right of its box, so nudge it into line. */}
          <h1 className="-ml-[0.055em] text-[min(16.4vw,96px)] leading-none font-medium tracking-[-0.05em] whitespace-nowrap md:text-[min(10.6vw,128px)]">
            {site.name}
          </h1>
          <p className="max-w-[620px] text-[22px] leading-tight tracking-[-0.02em] text-balance md:text-[clamp(24px,2.6vw,32px)]">
            {site.headline}
          </p>
        </div>
        <Gadget className="w-33 shrink-0 md:w-[min(23.5vw,300px)]" />
      </section>
      <Portfolio
        // Everything passed here is sent to the browser, so only what's shown is.
        jobs={jobs.map(
          ({ slug, company, role, startDate, endDate, frontendShare, tech }) => ({
            slug,
            company,
            role,
            startDate,
            endDate,
            frontendShare,
            tech,
          }),
        )}
        highlights={Object.fromEntries(
          jobs.map(({ slug, highlights }) => [
            slug,
            <MarkdownList
              key={slug}
              items={highlights.slice(0, 3)}
              className="text-[17px]"
            />,
          ]),
        )}
        projects={projects.map(({ slug, title, summary, status, tech }) => ({
          slug,
          title,
          // Each summary is inside a link, so it can't have links of its own.
          summary: plainText(summary),
          status,
          tech,
        }))}
      />
    </>
  );
}
