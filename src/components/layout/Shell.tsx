import { Sidebar } from "@/components/layout/Sidebar";
import { TopBar } from "@/components/layout/TopBar";
import { MobileNav } from "@/components/layout/MobileNav";

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-dvh overflow-hidden bg-black">
      <div className="hidden p-2 pr-0 lg:block">
        <Sidebar />
      </div>

      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <div className="bg-space flex-1 overflow-auto pb-24 lg:pb-0">
          <TopBar />
          <div className="grid gap-2 px-2 pb-4 pt-2">{children}</div>
        </div>
      </div>

      <MobileNav />
    </div>
  );
}
