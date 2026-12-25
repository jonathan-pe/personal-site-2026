import { useRef, type RefObject, type TouchEvent } from "react";

const isIOS = () => CSS.supports("-webkit-touch-callout", "none");

/**
 * Focuses a field without letting iOS slide the page up to reveal it. iOS looks
 * at where the field is at the moment it gets focus, and still moves the page
 * with preventScroll. So the field is put above the screen for that moment, and
 * put back before anything is painted.
 */
function focusInPlace(field: HTMLElement) {
  const { transition, opacity, transform } = field.style;
  field.style.transition = "none";
  field.style.opacity = "0";
  field.style.transform = "translateY(-2000px)";
  try {
    field.blur();
    field.focus({ preventScroll: true });
  } finally {
    Object.assign(field.style, { transition, opacity, transform });
  }
  // iOS 27 can leave the keyboard closed after someone dismissed it by hand.
  // Focusing again brings it back.
  field.focus({ preventScroll: true });
}

/** Touch handlers that take over tapping into a field on iOS. */
export function useCalmFocus(fieldRef: RefObject<HTMLElement | null>) {
  const start = useRef<{ x: number; y: number } | null>(null);

  return {
    onTouchStart(event: TouchEvent) {
      const { clientX, clientY } = event.touches[0];
      start.current = { x: clientX, y: clientY };
    },
    onTouchEnd(event: TouchEvent) {
      const field = fieldRef.current;
      const from = start.current;
      start.current = null;
      if (!field || !from || !isIOS()) return;
      // Already typing, so let the tap move the cursor.
      if (document.activeElement === field) return;
      // Zoomed in, so the page has to move to show the field.
      if ((window.visualViewport?.scale ?? 1) > 1.01) return;
      const { clientX, clientY } = event.changedTouches[0];
      if (Math.hypot(clientX - from.x, clientY - from.y) > 10) return;

      // The keyboard only opens when focus happens inside the tap itself.
      event.preventDefault();
      focusInPlace(field);
    },
    onTouchCancel() {
      start.current = null;
    },
  };
}
