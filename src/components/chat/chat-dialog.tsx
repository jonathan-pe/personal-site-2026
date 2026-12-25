"use client";

import { Dialog } from "@base-ui/react/dialog";
import { type RefObject, useCallback, useEffect, useRef } from "react";

import { isPhone } from "@/lib/screen";

import { chatFrame } from "./chat-frame";
import { ChatPanel } from "./chat-panel";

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

/** The open chat. It stays in the page when closed, to keep the conversation. */
export function ChatDialog({
  open,
  onOpenChange,
  button,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Gets the focus back when the chat closes. */
  button: RefObject<HTMLButtonElement | null>;
}) {
  const popup = useRef<HTMLDivElement>(null);
  const setPopup = useCallback((element: HTMLDivElement | null) => {
    popup.current = element;
    return followVisibleArea(element);
  }, []);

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
    if (isPhone()) onOpenChange(false);
  }, [onOpenChange]);

  return (
    // Not modal, so visitors can follow a link in an answer and keep chatting.
    <Dialog.Root
      open={open}
      onOpenChange={onOpenChange}
      modal={false}
      disablePointerDismissal
    >
      <Dialog.Portal keepMounted>
        {/* Reaches past the screen, so the page never shows around the chat
            while the keyboard slides in or out. */}
        <div
          hidden={!open}
          className="fixed inset-x-0 -inset-y-[100vh] z-50 bg-card md:hidden"
        />
        <Dialog.Popup
          ref={setPopup}
          // Otherwise a tap on a phone would put a focus ring on the X.
          initialFocus={() => (isPhone() ? popup.current : true)}
          finalFocus={button}
          data-chat=""
          className={chatFrame}
        >
          <ChatPanel onNavigate={closeOnPhone} />
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
