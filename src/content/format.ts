import type { Job, ProjectStatus } from "./types";

const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

// Reads the string directly, because parsing it as a Date can shift the month
// in time zones behind UTC.
function monthYear(isoDate: string) {
  const [year, month] = isoDate.split("-");
  return `${months[Number(month) - 1]} ${year}`;
}

export function jobDates({ startDate, endDate }: Pick<Job, "startDate" | "endDate">) {
  return `${monthYear(startDate)} to ${endDate ? monthYear(endDate) : "now"}`;
}

const statusLabels: Record<ProjectStatus, string> = {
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
