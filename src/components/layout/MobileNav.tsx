"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems } from "@/data/site";
import { NavIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-green-900 bg-black/95 backdrop-blur-sm lg:hidden">
      <div className="flex h-14 items-center justify-around px-1">
        {navItems.map((item) => {
          const active = pathname === item.href;
          const short =
            item.path === "/home"
              ? "Home"
              : item.path === "/experience"
                ? "Work"
                : item.path.slice(1).replace(/^\w/, (c) => c.toUpperCase());

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-md px-1 py-1 font-mono transition-colors",
                active ? "text-green-500" : "text-zinc-500 hover:text-green-600",
              )}
            >
              <NavIcon name={item.icon} className="size-4" />
              <span className="truncate text-[0.6rem] font-semibold leading-tight">{short}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
