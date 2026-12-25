"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";

import { Button } from "@/components/ui/button";

import { ChatButtonFace } from "./chat-button-face";
import { chatFrame } from "./chat-frame";

const loadDialog = () =>
  import("./chat-dialog").then((module) => module.ChatDialog);

// Most visitors never open the chat, and with its dialog it's over 50 KB of
// code, so it all loads when someone reaches for the button.
const ChatDialog = dynamic(loadDialog, {
  ssr: false,
  // The empty box shows at once, so a tap on a slow phone never seems ignored.
  loading: () => <div className={chatFrame} />,
});

export function Chat() {
  const button = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [opened, setOpened] = useState(false);

  // A failed load is tried again when the chat opens.
  const preload = () => void loadDialog().catch(() => {});

  return (
    <>
      <Button
        ref={button}
        variant="key-primary"
        aria-haspopup="dialog"
        aria-expanded={open}
        onPointerEnter={preload}
        onFocus={preload}
        onClick={() => {
          setOpen(!open);
          setOpened(true);
        }}
        className="fixed right-4 bottom-6 z-40 size-14 gap-2.5 rounded-[14px] p-0 text-base font-semibold md:right-6 md:h-12 md:w-auto md:rounded-lg md:pr-5 md:pl-2.5"
      >
        <ChatButtonFace />
        <span className="max-md:sr-only">Ask about my work</span>
      </Button>
      {opened && (
        <ChatDialog open={open} onOpenChange={setOpen} button={button} />
      )}
    </>
  );
}
