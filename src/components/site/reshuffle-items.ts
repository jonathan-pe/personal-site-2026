// The data-item of each row and tile. use-reshuffle.ts finds them by these, so
// the lists and the filter have to agree on them.
export const jobItem = ({ slug }: { slug: string }) => `job-${slug}`;
export const projectItem = ({ slug }: { slug: string }) => `project-${slug}`;
