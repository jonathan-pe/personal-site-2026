import { LogViewer } from "./log-viewer";

const demos: Record<string, typeof LogViewer> = {
  apple: LogViewer,
};

/** Jobs with something to try, matched by the job's slug. */
export function hasDemo(slug: string) {
  return Object.hasOwn(demos, slug);
}

export function JobDemo({ slug, size }: { slug: string; size?: "sm" | "lg" }) {
  const Demo = hasDemo(slug) ? demos[slug] : null;
  return Demo && <Demo size={size} />;
}
