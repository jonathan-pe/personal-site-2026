import type { Metadata } from "next";

import { Portfolio } from "@/components/site/portfolio";
import { getJobs, getProjects } from "@/content";
import { site } from "@/content/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export const ensureStatic = "navigation";

export default async function HomePage() {
  const [jobs, projects] = await Promise.all([getJobs(), getProjects()]);

  return (
    <>
      <h1 className="mt-3 max-w-[960px] text-[clamp(36px,5.6vw,68px)] leading-[1.04] font-medium tracking-[-0.045em] text-balance">
        {site.headline}
      </h1>
      <Portfolio jobs={jobs} projects={projects} />
    </>
  );
}
