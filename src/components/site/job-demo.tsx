import { LogViewer } from "./log-viewer";

type Demo = React.ComponentType<{ size?: "sm" | "lg" }>;

const demos: Record<string, Demo> = {
  apple: LogViewer,
};

/** Jobs with something to try, matched by the job's slug. */
export function hasDemo(slug: string) {
  return Object.hasOwn(demos, slug);
}

/** Leaves itself out for jobs without a demo. */
export function JobDemo({ slug, size }: { slug: string; size?: "sm" | "lg" }) {
  if (!hasDemo(slug)) return null;
  const Demo = demos[slug];
  return <Demo size={size} />;
}
