import type { Job, ProjectStatus } from "./types";

// Kept in UTC, because time zones behind it can shift the month.
const monthYear = (isoDate: string) =>
  new Date(isoDate).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

export function jobDates({ startDate, endDate }: Pick<Job, "startDate" | "endDate">) {
  return `${monthYear(startDate)} to ${endDate ? monthYear(endDate) : "now"}`;
}

export const statusLabels: Record<ProjectStatus, string> = {
  live: "Live",
  "in-development": "In progress",
  archived: "Archived",
  concept: "Concept",
};

export function statusLabel(status: ProjectStatus) {
  return statusLabels[status];
}

export function focusLabel(frontendShare: number) {
  return `${frontendShare}% frontend, ${100 - frontendShare}% backend`;
}
