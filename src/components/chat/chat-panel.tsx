"use client";

import { useChat } from "@ai-sdk/react";
import { Dialog } from "@base-ui/react/dialog";
import { DefaultChatTransport, type UIMessage } from "ai";
import { cn } from "cn";
import { ArrowUpIcon, SquareIcon, XIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { maxAnswerLength, maxMessages, maxQuestionLength } from "@/chat/limits";
import { GadgetIcon } from "@/components/site/gadget-icon";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";

import { Answer } from "./answer";
import { useCalmFocus } from "./use-calm-focus";

const suggestions = [
  "What is Jonathan working on now?",
  "What hard problems has Jonathan solved?",
  "Which projects can I try?",
];

const tooManyQuestions = "too-many-questions";

function messageText(message: UIMessage) {
  return message.parts
    .map((part) => (part.type === "text" ? part.text : ""))
    .join("");
}

const transport = new DefaultChatTransport({
  api: "/api/chat",
  prepareSendMessagesRequest: ({ messages }) => ({
    body: {
      messages: messages
        .map((message) => ({
          role: message.role,
          content: messageText(message).slice(
            0,
            message.role === "user" ? maxQuestionLength : maxAnswerLength,
          ),
        }))
        // An answer that failed or was stopped early can be empty.
        .filter(({ content }) => content.trim())
        .slice(-maxMessages),
    },
  }),
  fetch: async (input, init) => {
    const response = await fetch(input, init);
    // Sent by the firewall, so the body isn't ours to read a reason from. The
    // rule can be set to answer with either status, and our own 403 is only
    // for other sites, which never run this code.
    if (response.status === 429 || response.status === 403)
      throw new Error(tooManyQuestions);
    return response;
  },
});

const hasRoomForKeyboard = () =>
  window.matchMedia("(min-width: 768px)").matches;

export function ChatPanel({ onNavigate }: { onNavigate: () => void }) {
  const { messages, sendMessage, status, stop, error } = useChat({ transport });
  const [question, setQuestion] = useState("");
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const calmFocus = useCalmFocus(inputRef);
  const scrollRef = useRef<HTMLDivElement>(null);

  const busy = status === "submitted" || status === "streaming";
  const last = messages.at(-1);
  const waiting = busy && !(last?.role === "assistant" && messageText(last));

  useEffect(() => {
    // Not on phones, where it would open the keyboard over the suggestions.
    if (hasRoomForKeyboard()) inputRef.current?.focus({ preventScroll: true });
  }, []);

  // Scrolls only this box. scrollIntoView would move the page behind it too.
  useEffect(() => {
    const box = scrollRef.current!;
    box.scrollTop = box.scrollHeight;
  }, [messages, status]);

  // Keeps the latest answer in view when the keyboard makes the box shorter.
  useEffect(() => {
    const box = scrollRef.current!;
    let height = box.clientHeight;
    const observer = new ResizeObserver(() => {
      const lost = height - box.clientHeight;
      height = box.clientHeight;
      if (lost > 0 && box.querySelector("[role=log]")) box.scrollTop += lost;
    });
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  function ask(text: string) {
    if (busy || !text.trim()) return;
    sendMessage({ text: text.trim() });
    setQuestion("");
  }

  return (
    <>
      <div className="flex touch-none items-center gap-3 border-b py-3 pr-3 pl-5">
        <GadgetIcon className="size-9 shrink-0" />
        <div className="flex-1">
          <Dialog.Title className="font-semibold">Ask about my work</Dialog.Title>
          <Dialog.Description className="text-sm text-muted-foreground">
            AI answers. They can be wrong.
          </Dialog.Description>
        </div>
        <Dialog.Close
          render={<Button variant="ghost" className="size-11" />}
          aria-label="Close chat"
        >
          <XIcon className="size-5" aria-hidden="true" />
        </Dialog.Close>
      </div>

      <div
        ref={scrollRef}
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-4 text-base"
      >
        {messages.length === 0 ? (
          <ul className="flex flex-col items-start gap-4">
            {suggestions.map((suggestion) => (
              <li key={suggestion}>
                <Button
                  variant="secondary"
                  className="key h-auto min-h-11 border-0 px-4 py-2 text-left text-base whitespace-normal"
                  onClick={() => {
                    ask(suggestion);
                    if (hasRoomForKeyboard()) inputRef.current?.focus({ preventScroll: true });
                  }}
                >
                  {suggestion}
                </Button>
              </li>
            ))}
          </ul>
        ) : (
          <div role="log" aria-label="Conversation" className="flex flex-col gap-4">
            {messages.map((message) => {
              const text = messageText(message);
              if (!text) return null;
              const mine = message.role === "user";
              return (
                <div
                  key={message.id}
                  className={cn(
                    "max-w-[88%] rounded-2xl px-4 py-2.5",
                    mine
                      ? "self-end bg-primary whitespace-pre-wrap wrap-anywhere text-primary-foreground"
                      : "self-start bg-popover text-popover-foreground",
                  )}
                >
                  <span className="sr-only">{mine ? "You: " : "Answer: "}</span>
                  {mine ? text : <Answer text={text} onNavigate={onNavigate} />}
                </div>
              );
            })}
            {waiting && <p className="text-muted-foreground">Thinking…</p>}
            {error && (
              <p role="alert">
                {error.message === tooManyQuestions
                  ? "That's a lot of questions in a short time. Try again in ten minutes, or "
                  : "The chat can't answer right now. Try again later, or "}
                <a
                  href={`mailto:${site.email}`}
                  className="font-medium underline underline-offset-3"
                >
                  send me an email
                </a>
                .
              </p>
            )}
          </div>
        )}
      </div>

      <form
        className="flex items-end gap-3 border-t p-3 pb-[max(1rem,env(safe-area-inset-bottom))]"
        onSubmit={(event) => {
          event.preventDefault();
          ask(question);
          inputRef.current?.focus({ preventScroll: true });
        }}
      >
        <textarea
          ref={inputRef}
          {...calmFocus}
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          onKeyDown={(event) => {
            // Enter also confirms a word in Japanese and Chinese keyboards.
            if (
              event.key === "Enter" &&
              !event.shiftKey &&
              !event.nativeEvent.isComposing
            ) {
              event.preventDefault();
              ask(question);
            }
          }}
          rows={1}
          maxLength={maxQuestionLength}
          aria-label="Your question"
          placeholder="Ask a question"
          className="field-sizing-content max-h-32 min-h-11 flex-1 resize-none rounded-lg border bg-popover px-3.5 py-2.5 text-base leading-snug outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
        />
        {busy ? (
          <Button
            type="button"
            variant="secondary"
            className="key mb-1.5 size-11 border-0"
            aria-label="Stop answering"
            onClick={() => stop()}
          >
            <SquareIcon className="size-4 fill-current" aria-hidden="true" />
          </Button>
        ) : (
          <Button
            type="submit"
            className="key key-primary mb-1.5 size-11 border-0"
            aria-label="Send"
          >
            <ArrowUpIcon className="size-5" aria-hidden="true" />
          </Button>
        )}
      </form>
    </>
  );
}
