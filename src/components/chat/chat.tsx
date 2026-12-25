"use client";

import { Dialog } from "@base-ui/react/dialog";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { isPhone } from "@/lib/screen";

import { ChatButtonFace } from "./chat-button-face";

// Most visitors never open the chat, so its code loads on the first open.
const ChatPanel = dynamic(
  () => import("./chat-panel").then((module) => module.ChatPanel),
  { ssr: false },
);

/**
 * Keeps the chat inside the part of the screen that the phone keyboard leaves
 * free. Safari doesn't shrink the page for the keyboard. It slides the page up,
 * fixed elements included, so a full-height chat would go off the top and show
 * the page below it.
 */
function followVisibleArea(popup: HTMLElement | null) {
  const visible = window.visualViewport;
  if (!popup || !visible) return;

  const update = () => {
    // Pinch zoom changes these numbers too, and the chat should stay put then.
    if (visible.scale > 1.01) return;
    popup.style.setProperty("--visible-top", `${visible.offsetTop}px`);
    popup.style.setProperty("--visible-height", `${visible.height}px`);
  };
  update();
  visible.addEventListener("resize", update);
  visible.addEventListener("scroll", update);
  return () => {
    visible.removeEventListener("resize", update);
    visible.removeEventListener("scroll", update);
  };
}

export function Chat() {
  const [open, setOpen] = useState(false);
  const [opened, setOpened] = useState(false);

  // iOS can scroll the page for the keyboard even while scrolling is off.
  useEffect(() => {
    if (!open || !isPhone()) return;
    const top = window.scrollY;
    const stay = () => {
      if (window.scrollY !== top) window.scrollTo({ top, behavior: "instant" });
    };
    window.addEventListener("scroll", stay);
    return () => window.removeEventListener("scroll", stay);
  }, [open]);

  // On phones the chat covers the page that a link in it opens.
  const closeOnPhone = useCallback(() => {
    if (isPhone()) setOpen(false);
  }, []);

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
          <Button
            variant="key-primary"
            className="fixed right-4 bottom-6 z-40 size-14 gap-2.5 rounded-[14px] p-0 text-base font-semibold md:right-6 md:h-12 md:w-auto md:rounded-lg md:pr-5 md:pl-2.5"
          />
        }
      >
        <ChatButtonFace />
        <span className="max-md:sr-only">Ask about my work</span>
      </Dialog.Trigger>
      {/* Kept in the page after the first open, so closing doesn't lose the
          conversation. */}
      <Dialog.Portal keepMounted={opened}>
        {/* Reaches past the screen, so the page never shows around the chat
            while the keyboard slides in or out. */}
        <div
          hidden={!open}
          className="fixed inset-x-0 -inset-y-[100vh] z-50 bg-card md:hidden"
        />
        <Dialog.Popup
          ref={followVisibleArea}
          data-chat=""
          className="fixed inset-x-0 top-(--visible-top,0px) z-50 flex h-(--visible-height,100dvh) flex-col overflow-hidden bg-card text-card-foreground outline-none data-closed:hidden md:inset-auto md:right-6 md:bottom-24 md:h-[min(560px,calc(100dvh-7.5rem))] md:w-[400px] md:rounded-[28px] md:border md:shadow-xl"
        >
          <ChatPanel onNavigate={closeOnPhone} />
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
