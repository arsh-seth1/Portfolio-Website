"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems, siteConfig } from "@/data/site";
import { IconTerminal, NavIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-full w-56 shrink-0 flex-col overflow-hidden rounded-lg border border-green-900/80 bg-black/90 xl:w-60">
      <div className="flex items-center gap-2 border-b border-green-900/80 px-3 py-3">
        <IconTerminal className="size-4 shrink-0 text-green-600" />
        <div className="truncate font-mono text-xs text-green-500">{siteConfig.prompt}</div>
      </div>

      <div className="px-3 pb-1 pt-3 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-green-700">
        Navigation
      </div>

      <nav className="flex flex-col gap-0.5 border-b border-green-900/80 px-2 pb-3">
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group rounded-md border border-transparent px-2 py-2 font-mono transition-colors",
                active
                  ? "border-green-800 bg-green-950/40"
                  : "hover:border-green-900 hover:bg-green-950/20",
              )}
            >
              <div className="flex items-center gap-2.5">
                <NavIcon
                  name={item.icon}
                  className={cn(
                    "size-4 shrink-0 transition-colors",
                    active
                      ? "text-green-500"
                      : "text-zinc-600 group-hover:text-green-600",
                  )}
                />
                <div className="min-w-0 leading-tight">
                  <div
                    className={cn(
                      "truncate text-xs transition-colors",
                      active
                        ? "text-emerald-400"
                        : "text-zinc-400 group-hover:text-emerald-500",
                    )}
                  >
                    {item.path}
                  </div>
                  <div className="truncate text-[10px] text-zinc-600">{item.label}</div>
                </div>
              </div>
            </Link>
          );
        })}
      </nav>

      <div className="px-3 pb-1 pt-3 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-green-700">
        System
      </div>
      <div className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5 px-3 font-mono text-[11px] text-zinc-500">
        <span className="text-zinc-600">os</span>
        <span>{siteConfig.system.os}</span>
        <span className="text-zinc-600">kernel</span>
        <span>{siteConfig.system.kernel}</span>
        <span className="text-zinc-600">uptime</span>
        <span>{siteConfig.system.uptime}</span>
        <span className="text-zinc-600">shell</span>
        <span>{siteConfig.system.shell}</span>
        <span className="text-zinc-600">user</span>
        <span>{siteConfig.system.user}</span>
      </div>

      <pre
        aria-hidden
        className="mt-auto select-none overflow-hidden px-3 pb-3 pt-4 font-mono text-[8px] leading-[1.05] text-green-900"
      >{`
      .     .
  .  .  :  .  .
'.  \\ | /  .'
--\\  O  /--
.'  / | \\  '.
  '  . : .  '
      '
`}</pre>
    </aside>
  );
}
