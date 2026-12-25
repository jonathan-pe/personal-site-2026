"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

import { useTileHover } from "./use-tile-hover";

// One place per hour of the day, from 12 hours ahead of UTC to 11 behind. None
// of them change their clocks, so it's always 5pm in exactly one.
const cities = [
  "Fiji",
  "Noumea",
  "Brisbane",
  "Tokyo",
  "Singapore",
  "Bangkok",
  "Dhaka",
  "Karachi",
  "Dubai",
  "Nairobi",
  "Johannesburg",
  "Lagos",
  "Accra",
  "Cape Verde",
  "South Georgia",
  "Sao Paulo",
  "Puerto Rico",
  "Bogota",
  "Costa Rica",
  "Phoenix",
  "Pitcairn",
  "Gambier",
  "Honolulu",
  "Pago Pago",
];

function subscribe(onChange: () => void) {
  const timer = setInterval(onChange, 15_000);
  return () => clearInterval(timer);
}

const currentMinute = () => Math.floor(Date.now() / 60_000);

function findCity(minute: number) {
  const hoursAhead = 17 - (Math.floor(minute / 60) % 24);
  return {
    name: cities[(12 - hoursAhead + 24) % 24],
    time: `5:${String(minute % 60).padStart(2, "0")}pm`,
  };
}

/** Names a city where it's 5pm now. Prerenders as "somewhere". */
export function FiveOClockCity() {
  const minute = useSyncExternalStore(subscribe, currentMinute, () => null);
  const city = minute === null ? null : findCity(minute);

  // On hover, the name flips through a few other places and back to this one.
  const [flips, setFlips] = useState(0);
  const ref = useTileHover<HTMLSpanElement>(() => setFlips(3));
  useEffect(() => {
    if (flips === 0) return;
    const timer = setTimeout(() => setFlips(flips - 1), 85);
    return () => clearTimeout(timer);
  }, [flips]);
  // Every seventh one, so the places are far apart.
  const passing =
    flips > 0 && minute !== null
      ? cities[(minute + flips * 7) % cities.length]
      : null;

  return (
    <span
      ref={ref}
      className="flex flex-col gap-1 text-screen-foreground @[10rem]:gap-2.5"
    >
      <span className="text-sm leading-tight @[10rem]:text-base">
        It&apos;s 5 o&apos;clock in
      </span>
      <span className="font-mono text-base leading-tight font-medium text-primary @[10rem]:text-2xl @[30rem]:text-5xl">
        {passing ?? city?.name ?? "somewhere"}
      </span>
      <span className="font-mono text-sm leading-tight @[10rem]:text-base">
        {city?.time ?? "5:00pm"}
      </span>
    </span>
  );
}
