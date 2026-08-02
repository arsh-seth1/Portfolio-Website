"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/data/site";
import { IconLinkedIn } from "@/components/ui/Icons";

export function TopBar() {
  const [time, setTime] = useState("--:--:--");

  useEffect(() => {
    const tick = () => {
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date()),
      );
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <header className="px-2 pt-2 font-mono">
      <div className="flex items-center justify-between gap-3 rounded-lg border border-green-900/80 bg-black/50 px-3 py-2.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="relative flex size-9 shrink-0 items-center justify-center rounded-md border border-green-800 bg-black text-xs font-bold text-green-500">
            AS
            <span
              className="absolute -right-0.5 -top-0.5 size-2 rounded-full bg-green-500 ring-2 ring-black"
              aria-hidden
            />
          </div>
          <div className="min-w-0">
            <div className="truncate text-sm font-semibold uppercase tracking-wide text-zinc-200">
              {siteConfig.name}
            </div>
            <div className="hidden truncate text-[11px] text-zinc-500 sm:block">
              {siteConfig.role}
            </div>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={siteConfig.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex size-8 items-center justify-center rounded-md border border-green-900 text-green-600 transition-colors hover:border-green-600 hover:text-green-400"
          >
            <IconLinkedIn className="size-3.5" />
          </a>
          {siteConfig.social.leetcode ? (
            <a
              href={siteConfig.social.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode"
              className="hidden size-8 items-center justify-center rounded-md border border-green-900 text-[10px] font-bold text-green-600 transition-colors hover:border-green-600 hover:text-green-400 sm:flex"
            >
              LC
            </a>
          ) : null}
          <div className="rounded-md border border-green-900 px-2 py-1.5 text-[11px] font-semibold tabular-nums text-green-600 sm:text-xs">
            {siteConfig.timezone} {time}
          </div>
        </div>
      </div>
    </header>
  );
}
