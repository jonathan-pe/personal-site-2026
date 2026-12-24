import {
  createUIMessageStreamResponse,
  streamText,
  toUIMessageStream,
} from "ai";

import { chatInstructions } from "@/chat/instructions";
import { parseChatRequest } from "@/chat/request";
import { getJobs, getProjects } from "@/content";

export const maxDuration = 30;

export async function POST(request: Request) {
  // Browsers always send this, so other sites can't spend the credit through
  // their visitors.
  if (request.headers.get("sec-fetch-site") !== "same-origin") {
    return new Response("Forbidden", { status: 403 });
  }

  const messages = parseChatRequest(await request.text());
  if (!messages) return new Response("Bad request", { status: 400 });

  const [jobs, projects] = await Promise.all([getJobs(), getProjects()]);

  const result = streamText({
    // Goes through Vercel AI Gateway. The model has to be one that the
    // gateway's free tier covers: https://vercel.com/ai-gateway/models?freeTier=true
    model: "openai/gpt-oss-120b",
    instructions: chatInstructions(jobs, projects, new Date()),
    messages,
    reasoning: "low",
    // Reasoning counts toward this too.
    maxOutputTokens: 900,
    temperature: 0.3,
    maxRetries: 1,
    // Stops paying for an answer once the visitor stops it or leaves.
    abortSignal: request.signal,
  });

  return createUIMessageStreamResponse({
    // The default error text is generic, so gateway details stay on the server.
    stream: toUIMessageStream({ stream: result.stream, sendReasoning: false }),
  });
}
