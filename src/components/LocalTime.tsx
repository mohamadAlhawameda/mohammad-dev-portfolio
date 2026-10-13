"use client";

import { useEffect, useState } from "react";

const formatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/Toronto",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

export default function LocalTime({ seconds = true }: { seconds?: boolean }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const update = () => {
      const value = formatter.format(new Date());
      setTime(seconds ? value : value.slice(0, 5));
    };
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, [seconds]);

  return (
    <time className="local-time" suppressHydrationWarning>
      {time ?? (seconds ? "--:--:--" : "--:--")}
    </time>
  );
}
