export type Seo = {
  title: string | null;
  description: string | null;
  /** The picture shown when a link to the page is shared. */
  image: string | null;
};

export type Job = {
  slug: string;
  company: string;
  role: string;
  /** ISO dates. A missing end date means it's the current job. */
  startDate: string;
  endDate: string | null;
  /** How much of the job was frontend, from 0 to 100. */
  frontendShare: number | null;
  summary: string | null;
  highlights: string[];
  challenges: string[];
  learnings: string[];
  tech: string[];
  seo: Seo | null;
};

/** The parts of a job that its row on the home page shows. */
export type JobRow = Pick<
  Job,
  | "slug"
  | "company"
  | "role"
  | "startDate"
  | "endDate"
  | "frontendShare"
  | "tech"
>;

export type ProjectStatus =
  | "live"
  | "in-development"
  | "archived"
  | "concept";

export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  status: ProjectStatus | null;
  liveUrl: string | null;
  repositories: { name: string | null; url: string }[];
  images: ProjectImage[];
  features: string[];
  challenges: string[];
  learnings: string[];
  tech: string[];
  seo: Seo | null;
};

/** The parts of a project that its tile on the home page shows. */
export type ProjectTile = Pick<
  Project,
  "slug" | "title" | "summary" | "status" | "tech"
>;
