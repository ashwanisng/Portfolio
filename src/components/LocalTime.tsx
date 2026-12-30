"use client";

import { useSyncExternalStore } from "react";

const formatter = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit",
  timeZone: "Asia/Kolkata"
});

// Ticks once a minute; React re-reads the time on each tick.
function subscribe(onChange: () => void) {
  const id = setInterval(onChange, 30_000);
  return () => clearInterval(id);
}
const getTime = () => formatter.format(new Date());
// The server can't know the visitor's moment, so the first HTML just says IST.
const getServerTime = () => "";

// Shows the current time in India, e.g. "3:04 PM IST", so overseas clients know when Ashwani is working.
export default function LocalTime() {
  const time = useSyncExternalStore(subscribe, getTime, getServerTime);
  return <span suppressHydrationWarning>{time ? `${time} IST` : "IST"}</span>;
}
