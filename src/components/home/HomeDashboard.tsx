import Link from "next/link";
import { aboutBits, siteConfig } from "@/data/site";
import { coreSkills } from "@/data/skills";
import { experience } from "@/data/experience";
import { LeetCodePanel } from "@/components/home/LeetCodePanel";

const logLines = [
  { level: "OK", color: "text-green-500", msg: "portfolio modules loaded" },
  { level: "OK", color: "text-green-500", msg: "ready for incoming connections" },
  { level: "INFO", color: "text-green-500", msg: "building systems that scale" },
  { level: "WARN", color: "text-yellow-500", msg: "coffee buffer running low" },
  { level: "OK", color: "text-green-500", msg: "AI pipelines synchronized" },
  { level: "INFO", color: "text-green-500", msg: "all systems operational" },
];

export async function HomeDashboard() {
  const current = experience[0];

  return (
    <>
      <div className="grid gap-2 grid-cols-1 xl:grid-cols-12">
        <div className="xl:col-span-7">
          <div className="panel flex h-full min-w-0 flex-col items-start gap-2 px-4 py-4 sm:flex-row sm:items-center sm:gap-4">
            <div className="flex w-full min-w-0 flex-1 flex-col justify-center">
              <div className="text-sm font-semibold text-green-600 md:text-lg">
                &gt; hey there, I&apos;m
              </div>
              <div className="mt-2 flex whitespace-nowrap pl-3 text-2xl font-bold text-zinc-300 sm:pl-5 md:text-3xl xl:text-4xl">
                <span className="uppercase">{siteConfig.name}</span>
                <span className="animate-blink text-green-600">_</span>
              </div>
              <div className="flex flex-wrap gap-2 px-3 py-2 text-sm font-semibold lg:text-base xl:text-lg sm:px-5">
                <div className="truncate text-green-600">Senior Software Engineer</div>
                <div className="hidden truncate text-zinc-400 xl:block">| AI Engineer</div>
              </div>
              <div className="flex gap-2 pl-3 text-sm text-zinc-500 md:text-base sm:pl-0">
                <div className="shrink-0 text-green-600">&gt;</div>
                <div>{siteConfig.tagline}</div>
              </div>
              <div className="mt-4 flex flex-wrap gap-3 pl-3 text-gray-400 sm:pl-5">
                <Link
                  href="/experience"
                  className="rounded-lg border-2 border-zinc-600 p-2 text-xs transition-all duration-100 ease-in hover:scale-105 hover:border-green-600 hover:text-green-600 sm:text-sm lg:text-base"
                >
                  &gt; view experience
                </Link>
                <a
                  href={siteConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border-2 border-zinc-600 p-2 text-xs transition-all duration-100 ease-in hover:scale-105 hover:border-green-600 hover:text-green-600 sm:text-sm lg:text-base"
                >
                  &gt; get in touch
                </a>
              </div>
            </div>
            <div className="hidden shrink-0 select-none font-mono text-[10px] leading-[1.15] text-green-800 sm:block">
              <pre>{`    ╔═══╗
    ║ ◉ ║
    ╚═╤═╝
   ┌──┴──┐
   │ </> │
   └─────┘`}</pre>
            </div>
          </div>
        </div>

        <div className="xl:col-span-5">
          <div className="panel flex h-full min-w-0 flex-col p-3 text-zinc-300 sm:p-4">
            <div className="mb-2 flex items-center gap-1.5 text-sm lg:text-base">
              <span className="text-green-600">&gt;</span>
              <span className="text-green-600">~$ cat ~/about_me</span>
              <span className="animate-blink text-green-500">█</span>
            </div>
            <div className="flex flex-1 flex-col justify-center gap-1.5">
              {aboutBits.map((bit) => (
                <div
                  key={bit.text}
                  className="group flex cursor-default items-center gap-2.5 rounded border border-zinc-800/80 px-2.5 py-2 transition-all duration-200 ease-in-out hover:-translate-y-0.5 hover:border-green-500/60 hover:shadow-md hover:shadow-green-500/10"
                >
                  <span className="flex w-6 shrink-0 justify-center text-xl transition-transform duration-200 group-hover:scale-110">
                    {bit.icon}
                  </span>
                  <span className="text-sm leading-snug text-zinc-400 sm:text-base">
                    {bit.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <LeetCodePanel />

      <div className="grid gap-2 grid-cols-1 xl:grid-cols-2">
        <div className="panel min-w-0 p-2">
          <div className="mb-2 text-sm font-semibold text-green-600 lg:text-base">
            &gt; ls tech-stack
          </div>
          <div className="flex flex-wrap gap-2 pl-2 sm:pl-4">
            {coreSkills.map((skill) => (
              <div key={skill} className="chip">
                <span className="font-mono font-bold">{skill}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="panel flex min-w-0 flex-col p-3 sm:p-4">
          <div className="mb-2 text-sm font-semibold text-green-600 lg:text-base">
            &gt;~$ cat ~/status.log
          </div>
          <div className="flex flex-1 flex-col justify-center gap-1 font-semibold">
            {logLines.map((line, i) => (
              <div
                key={line.msg + i}
                className="flex truncate text-sm sm:text-base lg:text-lg"
              >
                <span className="shrink-0 text-zinc-600">[{String(i).padStart(2, "0")}]</span>
                <span className={`shrink-0 ${line.color}`}>[{line.level}]</span>
                <span className="truncate text-zinc-400"> {line.msg}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-2 grid-cols-1 xl:grid-cols-2">
        <div className="panel flex min-w-0 flex-col p-4">
          <div className="mb-3 text-sm font-semibold text-green-600 lg:text-base">
            &gt; neofetch --current-role
          </div>
          <div className="space-y-1 text-sm text-zinc-400 lg:text-base">
            <div>
              <span className="font-bold text-green-500">role</span>
              <span className="text-zinc-600"> ~ </span>
              {current.role}
            </div>
            <div>
              <span className="font-bold text-green-500">org</span>
              <span className="text-zinc-600"> ~ </span>
              {current.company}
              {current.client ? ` · ${current.client}` : ""}
            </div>
            <div>
              <span className="font-bold text-green-500">period</span>
              <span className="text-zinc-600"> ~ </span>
              {current.period}
            </div>
            <div>
              <span className="font-bold text-green-500">loc</span>
              <span className="text-zinc-600"> ~ </span>
              {current.location}
            </div>
            <div className="pt-2 text-zinc-500">{current.summary}</div>
          </div>
          <Link
            href="/experience"
            className="mt-4 text-sm text-zinc-500 transition-colors hover:text-green-600 lg:text-base"
          >
            &gt; cd /experience
          </Link>
        </div>

        <div className="panel flex min-w-0 flex-col overflow-hidden p-4">
          <div className="mb-2 text-sm font-semibold text-green-600 lg:text-base">
            &gt; logs.txt
          </div>
          <div className="flex flex-1 flex-col justify-center gap-0.5">
            {logLines.map((line, i) => (
              <div
                key={`log-${i}`}
                className="flex truncate text-sm font-semibold sm:text-base lg:text-lg"
              >
                <div className="shrink-0 text-zinc-600">[sys]</div>
                <div className={`shrink-0 ${line.color}`}>[{line.level}]</div>
                <div className="truncate text-zinc-400"> {line.msg}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
