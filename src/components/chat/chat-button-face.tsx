import {
  GadgetControls,
  GadgetEyes,
  gadgetLight,
  GadgetScreen,
  smilePath,
} from "@/components/site/gadget-parts";

/** Smiles while the chat is open, like the hero gadget when it's pressed. */
function Face() {
  return (
    <>
      <GadgetScreen />
      <GadgetEyes className="group-data-popup-open/button:hidden" />
      <path
        d={smilePath}
        className="hidden group-data-popup-open/button:inline"
        fill="none"
        stroke={gadgetLight}
        strokeWidth="3"
        strokeLinecap="round"
      />
    </>
  );
}

/**
 * Turns the green chat button into the little gadget. The button is its body,
 * so only the parts on top are drawn. Phones get the whole gadget; wider
 * screens get its face next to the label.
 */
export function ChatButtonFace() {
  return (
    <>
      <svg viewBox="0 0 64 60" aria-hidden="true" className="size-full md:hidden">
        <Face />
        <GadgetControls />
      </svg>
      <svg viewBox="8 8 48 36" aria-hidden="true" className="size-9 max-md:hidden">
        <Face />
      </svg>
    </>
  );
}
