import {
  getLeetCodeSnapshot,
  LEETCODE_PROFILE_URL,
  type DayCell,
} from "@/lib/leetcode";
import { cn } from "@/lib/utils";

const levelClass: Record<DayCell["level"], string> = {
  0: "bg-zinc-800/80",
  1: "bg-green-900",
  2: "bg-green-700",
  3: "bg-green-500",
  4: "bg-emerald-400",
};

function Heatmap({ cells, monthLabels }: { cells: DayCell[]; monthLabels: { label: string; col: number }[] }) {
  if (!cells.length) {
    return (
      <div className="py-6 text-center text-sm text-zinc-500">
        Heatmap unavailable —{" "}
        <a
          href={LEETCODE_PROFILE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-green-600 hover:underline"
        >
          open profile
        </a>
      </div>
    );
  }

  const weeks = Math.ceil(cells.length / 7);
  const cols = Array.from({ length: weeks }, (_, w) =>
    cells.slice(w * 7, w * 7 + 7),
  );

  return (
    <div className="min-w-0 overflow-x-auto pb-1">
      <div className="inline-block min-w-full">
        <div
          className="mb-1 grid gap-[3px]"
          style={{ gridTemplateColumns: `repeat(${weeks}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: weeks }, (_, col) => {
            const label = monthLabels.find((m) => m.col === col)?.label ?? "";
            return (
              <div
                key={`m-${col}`}
                className="h-4 text-[10px] leading-none text-zinc-500 sm:text-[11px]"
              >
                {label}
              </div>
            );
          })}
        </div>
        <div className="flex gap-[3px]">
          {cols.map((week, wi) => (
            <div key={wi} className="flex flex-1 flex-col gap-[3px]">
              {week.map((day) => (
                <div
                  key={day.date}
                  title={`${day.count} submission${day.count === 1 ? "" : "s"} on ${day.date}`}
                  className={cn(
                    "aspect-square w-full min-h-[9px] rounded-[2px]",
                    levelClass[day.level],
                  )}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export async function LeetCodePanel() {
  const data = await getLeetCodeSnapshot();

  return (
    <div className="panel min-w-0 p-3 sm:p-4">
      <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
        <div>
          <div className="text-sm font-semibold text-green-600 lg:text-base">
            &gt;~$ curl leetcode/{`{arshseth}`}
          </div>
          <div className="mt-1 text-xs text-zinc-500 sm:text-sm">
            Submission heatmap · {data.rangeLabel}
          </div>
        </div>
        <a
          href={LEETCODE_PROFILE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-zinc-500 transition-colors hover:text-green-500 sm:text-sm"
        >
          leetcode.com/u/arshseth →
        </a>
      </div>

      <div className="mb-4 grid gap-3 sm:grid-cols-[auto_1fr] sm:items-center">
        <div className="flex items-center gap-4">
          <div className="relative flex size-24 shrink-0 items-center justify-center rounded-full border-[3px] border-green-700 sm:size-28">
            <div className="text-center">
              <div className="text-xl font-bold text-zinc-200 sm:text-2xl">{data.solved}</div>
              <div className="text-[10px] uppercase tracking-wide text-zinc-500">Solved</div>
            </div>
          </div>
          <div className="flex flex-col gap-1.5 text-xs sm:text-sm">
            <div className="flex items-center justify-between gap-6 rounded border border-zinc-800 px-2.5 py-1">
              <span className="text-emerald-400">Easy</span>
              <span className="font-semibold text-zinc-300">{data.easy}</span>
            </div>
            <div className="flex items-center justify-between gap-6 rounded border border-zinc-800 px-2.5 py-1">
              <span className="text-yellow-400">Med.</span>
              <span className="font-semibold text-zinc-300">{data.medium}</span>
            </div>
            <div className="flex items-center justify-between gap-6 rounded border border-zinc-800 px-2.5 py-1">
              <span className="text-orange-400">Hard</span>
              <span className="font-semibold text-zinc-300">{data.hard}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-4 sm:text-sm">
          <div className="rounded border border-zinc-800 px-2.5 py-2">
            <div className="text-zinc-500">Submissions</div>
            <div className="mt-0.5 text-lg font-semibold text-zinc-200">{data.submissionsInRange}</div>
          </div>
          <div className="rounded border border-zinc-800 px-2.5 py-2">
            <div className="text-zinc-500">Active days</div>
            <div className="mt-0.5 text-lg font-semibold text-zinc-200">{data.activeDaysInRange}</div>
          </div>
          <div className="rounded border border-zinc-800 px-2.5 py-2">
            <div className="text-zinc-500">Max streak</div>
            <div className="mt-0.5 text-lg font-semibold text-zinc-200">{data.maxStreak}</div>
          </div>
          <div className="rounded border border-zinc-800 px-2.5 py-2">
            <div className="text-zinc-500">Badges</div>
            <div className="mt-0.5 text-lg font-semibold text-zinc-200">{data.badgeCount}</div>
            <div className="truncate text-[10px] text-zinc-600">{data.recentBadge}</div>
          </div>
        </div>
      </div>

      <Heatmap cells={data.cells} monthLabels={data.monthLabels} />

      <div className="mt-3 flex items-center justify-end gap-1.5 text-[10px] text-zinc-600">
        <span>Less</span>
        {[0, 1, 2, 3, 4].map((l) => (
          <span
            key={l}
            className={cn("inline-block size-2.5 rounded-[2px]", levelClass[l as DayCell["level"]])}
          />
        ))}
        <span>More</span>
      </div>
    </div>
  );
}
