import { useRef } from "react";
import { flushSync } from "react-dom";

import { animate, crisp, prefersCalm } from "@/lib/motion";

const nextPaint = () =>
  new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve)));

/**
 * Slides list items to their new places when a filter changes which are shown.
 * Lists are marked with data-reshuffle, and their items with data-item.
 *
 * Motion's own layout animations would do this too, but they add about 50 KB
 * and move items from JavaScript on every frame. These are handed to the
 * browser, so they stay smooth the first time as well.
 */
export function useReshuffle() {
  const root = useRef<HTMLDivElement>(null);
  const running = useRef<ReturnType<typeof animate>[]>([]);
  const turn = useRef(0);

  const lists = () => [
    ...(root.current?.querySelectorAll<HTMLElement>("[data-reshuffle]") ?? []),
  ];
  const itemsIn = (list: HTMLElement) => [
    ...list.querySelectorAll<HTMLElement>("[data-item]"),
  ];

  /** Where everything is now, with items placed relative to their list. */
  const measure = () => {
    const heights = new Map<string, number>();
    const items = new Map<string, { x: number; y: number; opacity: number }>();
    for (const list of lists()) {
      const box = list.getBoundingClientRect();
      heights.set(list.dataset.reshuffle!, box.height);
      for (const item of itemsIn(list)) {
        const { left, top } = item.getBoundingClientRect();
        items.set(item.dataset.item!, {
          x: left - box.left,
          y: top - box.top,
          opacity: Number(getComputedStyle(item).opacity),
        });
      }
    }
    return { heights, items };
  };

  // Motion leaves the last value on the element. A leftover height would stop
  // the work table from growing when a row opens.
  const clear = () => {
    running.current.forEach((animation) => animation.cancel());
    running.current = [];
    for (const list of lists()) {
      list.style.height = "";
      for (const item of itemsIn(list)) {
        item.style.opacity = "";
        item.style.transform = "";
      }
    }
  };

  /** `update` must set the state that decides which items are shown. */
  return {
    root,
    reshuffle: async (update: () => void, staying: Set<string>) => {
      const mine = ++turn.current;
      if (prefersCalm()) {
        clear();
        update();
        return;
      }
      const play = (...args: Parameters<typeof animate>) => {
        const animation = animate(...args);
        running.current.push(animation);
        return animation;
      };

      const leaving = lists()
        .flatMap(itemsIn)
        .filter((item) => !staying.has(item.dataset.item!));
      if (leaving.length > 0) {
        await play(leaving, { opacity: 0 }, { duration: 0.09, ease: "linear" });
      } else {
        // Drawing many items takes a moment, so the pressed key shows first.
        await nextPaint();
      }
      // The visitor picked another filter in the meantime.
      if (mine !== turn.current) return;

      // Measured before clearing, so a second pick carries on from mid-slide.
      const before = measure();
      clear();
      flushSync(update);
      const after = measure();

      for (const list of lists()) {
        const id = list.dataset.reshuffle!;
        const from = before.heights.get(id);
        const to = after.heights.get(id);
        if (from !== undefined && from !== to) {
          play(list, { height: [`${from}px`, `${to}px`] }, crisp);
        }
        for (const item of itemsIn(list)) {
          const was = before.items.get(item.dataset.item!);
          const now = after.items.get(item.dataset.item!)!;
          if (!was) {
            play(item, { opacity: [0, 1] }, { duration: 0.2 });
            continue;
          }
          const x = was.x - now.x;
          const y = was.y - now.y;
          if (x !== 0 || y !== 0) {
            const start = `translate(${x}px, ${y}px)`;
            play(item, { transform: [start, "translate(0px, 0px)"] }, crisp);
          }
          if (was.opacity < 1) {
            play(item, { opacity: [was.opacity, 1] }, { duration: 0.2 });
          }
        }
      }

      await Promise.all(running.current);
      if (mine === turn.current) clear();
    },
  };
}
