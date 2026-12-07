"use client";
import { useEffect, useState } from "react";

/** "18:15" in the given time zone, ticking. Renders nothing until mounted, so server and client agree. */
export default function LocalTime({ timeZone }: { timeZone: string }) {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { timeZone, hour: "2-digit", minute: "2-digit" });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, [timeZone]);
  return time ? <> · {time}</> : null;
}
