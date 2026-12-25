// Matches Tailwind's max-md. It's in rem like Tailwind's, because px would
// disagree with the CSS for visitors who changed their browser's font size.
export const phoneQuery = "(width < 48rem)";

export const isPhone = () => matchMedia(phoneQuery).matches;
