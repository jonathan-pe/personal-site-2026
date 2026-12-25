// Shared by the browser and the server. Every answer is paid for from a small
// free monthly credit, so these keep one visitor from using it all up. The
// number of requests per visitor is limited by a Vercel Firewall rule on
// /api/chat, which works across server instances.
export const maxQuestionLength = 500;
/** How much of the conversation is sent along, so long chats stay cheap. */
export const maxMessages = 9;
const maxAnswerLength = 2000;
export const maxLength = (role: string) =>
  role === "user" ? maxQuestionLength : maxAnswerLength;
export const maxBodyLength = 40_000;
