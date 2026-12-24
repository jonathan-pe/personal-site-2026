import {
  maxAnswerLength,
  maxBodyLength,
  maxMessages,
  maxQuestionLength,
} from "./limits";

export type ChatTurn = { role: "user" | "assistant"; content: string };

/**
 * Reads the conversation out of a request body. Returns null for anything the
 * chat itself wouldn't send. Only "user" and "assistant" are accepted, because
 * a "system" message from the browser would replace the bot's instructions.
 */
export function parseChatRequest(body: string): ChatTurn[] | null {
  if (body.length > maxBodyLength) return null;

  let data: unknown;
  try {
    data = JSON.parse(body);
  } catch {
    return null;
  }

  const messages = (data as { messages?: unknown } | null)?.messages;
  if (!Array.isArray(messages)) return null;
  if (messages.length === 0 || messages.length > maxMessages) return null;

  const turns: ChatTurn[] = [];
  for (const message of messages) {
    const { role, content } = (message ?? {}) as Record<string, unknown>;
    if (role !== "user" && role !== "assistant") return null;
    if (typeof content !== "string" || !content.trim()) return null;
    if (content.length > (role === "user" ? maxQuestionLength : maxAnswerLength))
      return null;
    turns.push({ role, content });
  }

  return turns.at(-1)?.role === "user" ? turns : null;
}
