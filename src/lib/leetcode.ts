export const LEETCODE_USERNAME = "arshseth";
export const LEETCODE_PROFILE_URL = `https://leetcode.com/u/${LEETCODE_USERNAME}/`;

export type DifficultyStat = {
  difficulty: "All" | "Easy" | "Medium" | "Hard";
  count: number;
};

export type DayCell = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

export type LeetCodeSnapshot = {
  solved: number;
  easy: number;
  medium: number;
  hard: number;
  badgeCount: number;
  recentBadge: string;
  maxStreak: number;
  submissionsInRange: number;
  activeDaysInRange: number;
  rangeLabel: string;
  cells: DayCell[];
  monthLabels: { label: string; col: number }[];
};

type CalendarMap = Record<string, number>;

const QUERY_STATS = `
  query getUserProfile($username: String!) {
    matchedUser(username: $username) {
      submitStats: submitStatsGlobal {
        acSubmissionNum { difficulty count }
      }
      badges { displayName }
    }
  }
`;

const QUERY_CAL = `
  query userProfileCalendar($username: String!, $year: Int) {
    matchedUser(username: $username) {
      userCalendar(year: $year) {
        submissionCalendar
        streak
      }
    }
  }
`;

async function graphql<T>(query: string, variables: Record<string, unknown>): Promise<T | null> {
  try {
    const res = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Referer: LEETCODE_PROFILE_URL,
      },
      body: JSON.stringify({ query, variables }),
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { data?: T };
    return json.data ?? null;
  } catch {
    return null;
  }
}

function levelFor(count: number): DayCell["level"] {
  if (count <= 0) return 0;
  if (count <= 2) return 1;
  if (count <= 5) return 2;
  if (count <= 10) return 3;
  return 4;
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function utcDateKey(d: Date) {
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
}

function buildHeatmap(
  calendar: CalendarMap,
  start: Date,
  endExclusive: Date,
): Pick<LeetCodeSnapshot, "cells" | "monthLabels" | "submissionsInRange" | "activeDaysInRange"> {
  const byDate = new Map<string, number>();
  for (const [ts, count] of Object.entries(calendar)) {
    const key = utcDateKey(new Date(Number(ts) * 1000));
    byDate.set(key, (byDate.get(key) ?? 0) + count);
  }

  // Align grid to Sunday of the week containing `start` (GitHub/LeetCode style).
  const cursor = new Date(start);
  const dow = cursor.getUTCDay();
  cursor.setUTCDate(cursor.getUTCDate() - dow);

  const cells: DayCell[] = [];
  let submissionsInRange = 0;
  let activeDaysInRange = 0;
  const monthLabels: { label: string; col: number }[] = [];
  let col = 0;
  let lastMonth = -1;

  while (cursor < endExclusive || cursor.getUTCDay() !== 0) {
    const key = utcDateKey(cursor);
    const inRange = cursor >= start && cursor < endExclusive;
    const count = inRange ? (byDate.get(key) ?? 0) : 0;

    if (inRange) {
      submissionsInRange += count;
      if (count > 0) activeDaysInRange += 1;
      const month = cursor.getUTCMonth();
      if (month !== lastMonth) {
        monthLabels.push({
          label: cursor.toLocaleString("en-US", { month: "short", timeZone: "UTC" }),
          col,
        });
        lastMonth = month;
      }
    }

    cells.push({
      date: key,
      count: inRange ? count : 0,
      level: inRange ? levelFor(count) : 0,
    });

    cursor.setUTCDate(cursor.getUTCDate() + 1);
    if (cursor.getUTCDay() === 0) col += 1;
    // Stop after completing the week that contains the last in-range day.
    if (cursor >= endExclusive && cursor.getUTCDay() === 0) break;
  }

  return { cells, monthLabels, submissionsInRange, activeDaysInRange };
}

/** Cached Oct 2025 – Feb 2026 calendar if GraphQL is unreachable. */
const FALLBACK_CALENDAR: CalendarMap = {
  "1759276800": 1, "1759536000": 1, "1759622400": 1, "1759795200": 1, "1759968000": 1,
  "1760227200": 1, "1760313600": 1, "1760400000": 1, "1760572800": 1, "1760832000": 1,
  "1760918400": 1, "1761177600": 29, "1761696000": 2, "1761868800": 8, "1762300800": 8,
  "1762387200": 9, "1762473600": 16, "1762905600": 15, "1762992000": 17, "1763078400": 1,
  "1763164800": 21, "1763337600": 3, "1763424000": 3, "1763510400": 3, "1763596800": 1,
  "1763683200": 2, "1763769600": 4, "1763856000": 3, "1763942400": 4, "1764028800": 5,
  "1764115200": 11, "1764201600": 5, "1764288000": 17, "1764374400": 2, "1764460800": 4,
  "1764547200": 4, "1764720000": 4, "1764806400": 5, "1764892800": 1, "1764979200": 1,
  "1765152000": 5, "1765238400": 13, "1765324800": 2, "1765411200": 4, "1765497600": 18,
  "1765584000": 16, "1765756800": 5, "1765843200": 7, "1765929600": 1, "1766016000": 3,
  "1766188800": 8, "1766275200": 1, "1766361600": 1, "1766448000": 1, "1766534400": 3,
  "1766620800": 2, "1766707200": 2, "1766793600": 2, "1766966400": 1, "1767052800": 1,
  "1767139200": 7, "1767225600": 1, "1767312000": 9, "1767398400": 4, "1767484800": 2,
  "1767571200": 4, "1767657600": 4, "1767830400": 1, "1767916800": 8, "1768003200": 1,
  "1768089600": 3, "1768348800": 2, "1768435200": 1, "1768521600": 1, "1768694400": 3,
  "1768780800": 1, "1768867200": 1, "1768953600": 2, "1769040000": 1, "1769472000": 4,
  "1769558400": 2, "1769644800": 2, "1769731200": 3, "1769817600": 1, "1769990400": 3,
  "1770076800": 2, "1770163200": 1, "1770249600": 1, "1770336000": 1, "1770681600": 2,
  "1770854400": 4, "1770940800": 3, "1771027200": 1, "1771286400": 2, "1771372800": 1,
  "1771545600": 3, "1771718400": 2, "1771804800": 4, "1771891200": 2, "1772064000": 11,
};

const FALLBACK_STATS = {
  solved: 428,
  easy: 108,
  medium: 244,
  hard: 76,
  badgeCount: 2,
  recentBadge: "50 Days Badge 2026",
  maxStreak: 15,
} as const;

export async function getLeetCodeSnapshot(): Promise<LeetCodeSnapshot> {
  const start = new Date(Date.UTC(2025, 9, 1));
  const endExclusive = new Date(Date.UTC(2026, 2, 1));

  const [statsData, cal2025, cal2026] = await Promise.all([
    graphql<{
      matchedUser: {
        submitStats: { acSubmissionNum: { difficulty: string; count: number }[] };
        badges: { displayName: string }[];
      } | null;
    }>(QUERY_STATS, { username: LEETCODE_USERNAME }),
    graphql<{
      matchedUser: { userCalendar: { submissionCalendar: string; streak: number } } | null;
    }>(QUERY_CAL, { username: LEETCODE_USERNAME, year: 2025 }),
    graphql<{
      matchedUser: { userCalendar: { submissionCalendar: string; streak: number } } | null;
    }>(QUERY_CAL, { username: LEETCODE_USERNAME, year: 2026 }),
  ]);

  const calendar: CalendarMap = {};
  for (const payload of [cal2025, cal2026]) {
    const raw = payload?.matchedUser?.userCalendar?.submissionCalendar;
    if (!raw) continue;
    try {
      Object.assign(calendar, JSON.parse(raw) as CalendarMap);
    } catch {
      /* ignore */
    }
  }

  const heatmap = buildHeatmap(
    Object.keys(calendar).length ? calendar : FALLBACK_CALENDAR,
    start,
    endExclusive,
  );

  const ac = statsData?.matchedUser?.submitStats.acSubmissionNum ?? [];
  const pick = (d: string) => ac.find((x) => x.difficulty === d)?.count;
  const badges = statsData?.matchedUser?.badges ?? [];
  const streak2025 = cal2025?.matchedUser?.userCalendar?.streak ?? 0;
  const streak2026 = cal2026?.matchedUser?.userCalendar?.streak ?? 0;

  return {
    solved: pick("All") ?? FALLBACK_STATS.solved,
    easy: pick("Easy") ?? FALLBACK_STATS.easy,
    medium: pick("Medium") ?? FALLBACK_STATS.medium,
    hard: pick("Hard") ?? FALLBACK_STATS.hard,
    badgeCount: badges.length || FALLBACK_STATS.badgeCount,
    recentBadge: badges[0]?.displayName ?? FALLBACK_STATS.recentBadge,
    maxStreak: Math.max(streak2025, streak2026, FALLBACK_STATS.maxStreak),
    submissionsInRange: heatmap.submissionsInRange,
    activeDaysInRange: heatmap.activeDaysInRange,
    rangeLabel: "Oct 2025 – Feb 2026",
    cells: heatmap.cells,
    monthLabels: heatmap.monthLabels,
  };
}
