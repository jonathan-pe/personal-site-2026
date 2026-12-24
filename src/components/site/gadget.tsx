"use client";

import { useEffect, useRef } from "react";

import { prefersCalm } from "@/lib/motion";

/**
 * The little gadget in the hero. Its eyes follow the pointer, it blinks, it
 * smiles when pressed, and it looks sleepy in the dark theme.
 *
 * The moving parts are HTML boxes rather than shapes inside one SVG, because
 * browsers can move boxes without repainting. Blinks are played one at a time
 * so nothing runs in between, and everything stops while it's out of view.
 */
export function Gadget({ className }: { className?: string }) {
  const button = useRef<HTMLButtonElement>(null);
  const eyes = useRef<HTMLSpanElement>(null);
  const lids = useRef<HTMLSpanElement>(null);
  const smile = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const gadget = button.current!;
    let frame = 0;
    let blink: ReturnType<typeof setTimeout>;
    let pointer = { x: 0, y: 0 };

    const look = () => {
      frame = 0;
      const box = gadget.getBoundingClientRect();
      const x = pointer.x - (box.left + box.width / 2);
      const y = pointer.y - (box.top + box.height * 0.4);
      const distance = Math.hypot(x, y) || 1;
      const pull = Math.min(1, distance / box.width) / distance;
      // Percentages of the eyes' own box, so it works at every size.
      eyes.current!.style.transform = `translate(${x * pull * 26}%, ${y * pull * 28}%)`;
    };
    const onPointer = (event: PointerEvent) => {
      pointer = { x: event.clientX, y: event.clientY };
      frame ||= requestAnimationFrame(look);
    };
    const lookAhead = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      eyes.current!.style.transform = "";
    };
    const blinkLater = () => {
      blink = setTimeout(
        () => {
          lids.current!.animate(
            { transform: ["scaleY(1)", "scaleY(0.08)", "scaleY(1)"] },
            { duration: 180, easing: "ease-in-out" },
          );
          blinkLater();
        },
        3000 + Math.random() * 3000,
      );
    };

    const stop = () => {
      removeEventListener("pointermove", onPointer);
      removeEventListener("pointerdown", onPointer);
      document.documentElement.removeEventListener("pointerleave", lookAhead);
      cancelAnimationFrame(frame);
      frame = 0;
      clearTimeout(blink);
    };
    const start = () => {
      stop();
      if (prefersCalm()) return;
      addEventListener("pointermove", onPointer, { passive: true });
      addEventListener("pointerdown", onPointer, { passive: true });
      document.documentElement.addEventListener("pointerleave", lookAhead);
      blinkLater();
    };

    const observer = new IntersectionObserver(([entry]) =>
      entry.isIntersecting ? start() : stop(),
    );
    observer.observe(gadget);
    return () => {
      observer.disconnect();
      stop();
      clearTimeout(smile.current);
    };
  }, []);

  const cheer = () => {
    const gadget = button.current!;
    gadget.dataset.happy = "";
    clearTimeout(smile.current);
    smile.current = setTimeout(() => delete gadget.dataset.happy, 1300);
  };

  return (
    <button
      ref={button}
      type="button"
      onClick={cheer}
      aria-label="Say hi to the little gadget"
      className={`group relative aspect-square touch-manipulation rounded-[25%] outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50 ${className ?? ""}`}
    >
      <span className="absolute inset-x-0 top-[6.25%] bottom-0 rounded-[25%/26.7%] bg-primary-side" />
      <span className="absolute inset-x-0 top-0 h-[93.75%] transition-transform duration-70 group-hover:translate-y-[0.7%] group-active:translate-y-[5%] motion-reduce:transition-none">
        <svg viewBox="0 0 64 60" aria-hidden="true" className="absolute inset-0 size-full">
          <rect width="64" height="60" rx="16" className="fill-primary" />
          <rect x="8" y="8" width="48" height="36" rx="10" fill="#131816" />
          <circle cx="14" cy="52" r="3" className="fill-primary-side" />
          <circle cx="23" cy="52" r="3" className="fill-primary-side" />
          <rect x="38" y="50" width="16" height="4" rx="2" className="fill-primary-side" />
        </svg>
        {/* 24 by 18 of the 64 by 60 drawing, starting at 20, 16 */}
        <span
          ref={eyes}
          className="absolute top-[26.667%] left-[31.25%] h-[30%] w-[37.5%] transition-transform duration-140 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none"
        >
          <span
            ref={lids}
            className="absolute inset-0 group-data-happy:invisible"
          >
            <span className="flex size-full justify-between transition-transform duration-240 motion-reduce:transition-none dark:scale-y-40">
              <span className="h-full w-1/3 rounded-full bg-[#eef2f0]" />
              <span className="h-full w-1/3 rounded-full bg-[#eef2f0]" />
            </span>
          </span>
          <svg
            viewBox="20 16 24 18"
            fill="none"
            aria-hidden="true"
            className="invisible absolute inset-0 size-full overflow-visible stroke-[#eef2f0] stroke-3 group-data-happy:visible"
            strokeLinecap="round"
          >
            <path d="M18.5 25a5.5 5.5 0 0 1 11 0M34.5 25a5.5 5.5 0 0 1 11 0M27.5 32a5 5 0 0 0 9 0" />
          </svg>
        </span>
      </span>
    </button>
  );
}
