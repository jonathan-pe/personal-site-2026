"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

import { useTileHover } from "./use-tile-hover";

// One place per hour of the day. None of them change their clocks, so it's
// always 5pm in exactly one.
const zones = [
  "Pacific/Fiji",
  "Pacific/Noumea",
  "Australia/Brisbane",
  "Asia/Tokyo",
  "Asia/Singapore",
  "Asia/Bangkok",
  "Asia/Dhaka",
  "Asia/Karachi",
  "Asia/Dubai",
  "Africa/Nairobi",
  "Africa/Johannesburg",
  "Africa/Lagos",
  "Africa/Accra",
  "Atlantic/Cape_Verde",
  "Atlantic/South_Georgia",
  "America/Sao_Paulo",
  "America/Puerto_Rico",
  "America/Bogota",
  "America/Costa_Rica",
  "America/Phoenix",
  "Pacific/Pitcairn",
  "Pacific/Gambier",
  "Pacific/Honolulu",
  "Pacific/Pago_Pago",
];

function subscribe(onChange: () => void) {
  const timer = setInterval(onChange, 15_000);
  return () => clearInterval(timer);
}

const currentMinute = () => Math.floor(Date.now() / 60_000);

function findCity(minute: number) {
  const now = new Date(minute * 60_000);
  const times = zones.map((zone) => {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: zone,
      hour: "numeric",
      minute: "2-digit",
      hourCycle: "h23",
    }).formatToParts(now);
    const read = (type: string) =>
      Number(parts.find((part) => part.type === type)?.value);
    return { zone, hour: read("hour"), minute: read("minute") };
  });

  const match = times.find((time) => time.hour === 17);
  if (!match) return null;
  return {
    name: cityName(match.zone),
    time: `5:${String(match.minute).padStart(2, "0")}pm`,
  };
}

const cityName = (zone: string) => zone.split("/")[1].replaceAll("_", " ");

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
  // Every seventh zone, so the places are far apart.
  const passing =
    flips > 0 && minute !== null
      ? cityName(zones[(minute + flips * 7) % zones.length])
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
