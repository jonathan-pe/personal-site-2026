"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { cn } from "cn";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { jobDates } from "@/content/format";
import type { Job } from "@/content/types";

import { BoldText } from "./bold-text";
import { FocusBar } from "./focus-bar";
import { hasDemo, JobDemo } from "./job-demo";

const columns =
  "grid gap-x-6 gap-y-1.5 px-4 md:gap-x-4 md:grid-cols-[120px_minmax(0,1fr)_132px_170px_16px] md:px-7 lg:gap-x-6 lg:grid-cols-[170px_minmax(0,1fr)_200px_196px_16px]";

const phoneQuery = "(max-width: 47.99rem)";

function subscribeToPhone(onChange: () => void) {
  const query = matchMedia(phoneQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function useIsPhone() {
  return useSyncExternalStore(
    subscribeToPhone,
    () => matchMedia(phoneQuery).matches,
    () => false,
  );
}

/** Each row's meter starts filling this many ms after the one above it. */
const meterStagger = 50;

export function WorkTable({ jobs }: { jobs: Job[] }) {
  // Until the visitor opens or closes a row, the first job with a demo is open
  // on larger screens and everything is closed on phones.
  const [chosen, setChosen] = useState<string[] | null>(null);
  const isPhone = useIsPhone();

  // Rows that a filter brings back, or a return to this page, would start the
  // meters again. Kept on <html> so it lasts until the site is reloaded. The
  // meters start at first paint, so they're done by then.
  useEffect(() => {
    const timer = setTimeout(() => {
      document.documentElement.dataset.metersFilled = "";
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const demoJob = jobs.find((job) => hasDemo(job.slug));
  const open = chosen ?? (demoJob && !isPhone ? [demoJob.slug] : []);

  return (
    <div className="mb-2.5 overflow-hidden rounded-[20px] md:rounded-[28px] border bg-card shadow-[0_10px_0_var(--key-side)] text-card-foreground">
      <div
        aria-hidden="true"
        className={cn(
          columns,
          "border-b py-3 text-[15px] text-muted-foreground max-md:hidden",
        )}
      >
        <span>Company</span>
        <span>Role</span>
        <span className="flex justify-between">
          <span>Frontend</span>
          <span>Backend</span>
        </span>
        <span>Dates</span>
      </div>
      <Accordion
        data-reshuffle="jobs"
        value={open}
        onValueChange={setChosen}
      >
        {jobs.map((job, i) => (
          <AccordionItem
            key={job.slug}
            value={job.slug}
            data-item={`job-${job.slug}`}
          >
            <AccordionTrigger
              className={cn(
                columns,
                "min-h-[58px] grid-cols-[minmax(0,1fr)_auto] items-center rounded-none border-0 py-3.5 text-base font-normal hover:bg-muted/50 hover:no-underline focus-visible:ring-inset max-md:**:data-[slot=accordion-trigger-icon]:hidden",
              )}
            >
              <span className="text-lg font-semibold">{job.company}</span>
              <span className="max-md:order-last max-md:col-span-full">
                {job.role}
              </span>
              <span className="max-md:hidden">
                {job.frontendShare !== null && (
                  <FocusBar
                    frontendShare={job.frontendShare}
                    fillDelay={i * meterStagger}
                  />
                )}
              </span>
              <span className="font-mono text-sm text-muted-foreground">
                {jobDates(job)}
              </span>
            </AccordionTrigger>
            <AccordionContent
              // The row that starts open shouldn't animate as the page loads.
              style={chosen === null ? { animation: "none" } : undefined}
              className={cn(
                "flex flex-wrap gap-x-10 gap-y-5 px-4 pt-1.5 pb-7 md:px-7",
                // Before hydration a phone still has the larger screen's row open.
                chosen === null && "max-md:hidden",
              )}
            >
              <div className="flex flex-[1_1_280px] flex-col gap-3.5">
                <ul className="flex list-disc flex-col gap-2 pl-5 text-[17px] leading-normal">
                  {job.highlights.slice(0, 3).map((highlight) => (
                    <li key={highlight}>
                      <BoldText>{highlight}</BoldText>
                    </li>
                  ))}
                </ul>
                <p className="text-[15px] leading-normal text-muted-foreground">
                  {job.tech.join(", ")}
                </p>
                <Link
                  href={`/work/${job.slug}`}
                  prefetch={true}
                  className="self-start py-2.5 text-base"
                >
                  More about this role
                  <span className="sr-only"> at {job.company}</span>
                </Link>
              </div>
              {hasDemo(job.slug) && (
                <div className="min-w-0 flex-[1_1_280px]">
                  <JobDemo slug={job.slug} />
                </div>
              )}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
