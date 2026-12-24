import { useEffect, useEffectEvent, useRef } from "react";

import { prefersCalm } from "@/lib/motion";

/**
 * Plays a picture's animation when a mouse enters the tile it's in, marked
 * with data-tile. Pictures outside a tile, like page banners, stay still.
 */
export function useTileHover<T extends Element>(play: (art: T) => void) {
  const ref = useRef<T>(null);
  const onEnter = useEffectEvent((event: Event) => {
    // A touch also "enters", but it's about to open the page.
    if ((event as PointerEvent).pointerType !== "mouse" || prefersCalm()) return;
    if (ref.current) play(ref.current);
  });

  useEffect(() => {
    const tile = ref.current?.closest("[data-tile]");
    const listener = (event: Event) => onEnter(event);
    tile?.addEventListener("pointerenter", listener);
    return () => tile?.removeEventListener("pointerenter", listener);
  }, []);

  return ref;
}
