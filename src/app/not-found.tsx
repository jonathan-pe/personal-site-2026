import type { Metadata } from "next";
import Link from "next/link";

import { SiteShell } from "@/components/site/site-shell";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <SiteShell>
      <h1 className="mt-3 text-[clamp(36px,5.6vw,68px)] leading-[1.04] font-medium tracking-[-0.045em]">
        This page doesn&apos;t exist.
      </h1>
      <p className="text-lg">
        It may have moved.{" "}
        <Link href="/" className="underline underline-offset-3">
          Go to the home page
        </Link>
        .
      </p>
    </SiteShell>
  );
}
