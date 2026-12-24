"use client";

import { Dialog } from "@base-ui/react/dialog";
import { MessageCircleIcon } from "lucide-react";
import dynamic from "next/dynamic";
import { useState } from "react";

import { Button } from "@/components/ui/button";

// Most visitors never open the chat, so its code loads on the first open.
const ChatPanel = dynamic(
  () => import("./chat-panel").then((module) => module.ChatPanel),
  { ssr: false },
);

export function Chat() {
  const [open, setOpen] = useState(false);
  const [opened, setOpened] = useState(false);

  return (
    // Not modal, so visitors can follow a link in an answer and keep chatting.
    <Dialog.Root
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (next) setOpened(true);
      }}
      modal={false}
      disablePointerDismissal
    >
      <Dialog.Trigger
        render={
          <Button className="key key-primary fixed right-4 bottom-6 z-40 size-13 gap-2 border-0 text-base font-semibold md:right-6 md:h-12 md:w-auto md:px-5" />
        }
      >
        <MessageCircleIcon className="size-5" aria-hidden="true" />
        <span className="max-md:sr-only">Ask about my work</span>
      </Dialog.Trigger>
      {/* Kept in the page after the first open, so closing doesn't lose the
          conversation. */}
      <Dialog.Portal keepMounted={opened}>
        <Dialog.Popup className="fixed inset-0 z-50 flex flex-col overflow-hidden bg-card text-card-foreground outline-none data-closed:hidden md:inset-auto md:right-6 md:bottom-24 md:h-[min(560px,calc(100dvh-7.5rem))] md:w-[400px] md:rounded-[28px] md:border md:shadow-xl">
          <ChatPanel
            onNavigate={() => {
              // On phones the chat covers the page that the link opens.
              if (!window.matchMedia("(min-width: 768px)").matches) setOpen(false);
            }}
          />
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
