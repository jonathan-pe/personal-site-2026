import type { Metadata } from "next";

import type { Seo } from "./types";

/** A page's search and sharing details. What's set in the Studio wins. */
export function pageMetadata({
  path,
  title,
  description,
  seo,
}: {
  path: string;
  title: string;
  description?: string;
  seo: Seo | null;
}): Metadata {
  return {
    title: seo?.title ?? title,
    description: seo?.description ?? description,
    alternates: { canonical: path },
    openGraph: seo?.image ? { url: path, images: [seo.image] } : undefined,
  };
}
