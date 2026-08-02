import type { Metadata } from "next";
import { experience } from "@/data/experience";

export const metadata: Metadata = {
  title: "Experience",
};

export default function ExperiencePage() {
  return (
    <div className="space-y-3">
      <div className="panel p-4">
        <div className="mb-1 text-sm font-semibold text-green-600 lg:text-base">
          &gt; cat ~/career.log
        </div>
        <p className="text-sm text-zinc-500">
          Four-plus years across product engineering, platform delivery, and AI systems.
        </p>
      </div>

      <div className="relative space-y-2 pl-4 before:absolute before:bottom-2 before:left-[7px] before:top-2 before:w-px before:bg-green-900">
        {experience.map((job) => (
          <article key={job.id} className="panel relative p-4">
            <span className="absolute -left-[21px] top-5 size-2.5 rounded-full border-2 border-green-600 bg-black" />
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h2 className="text-lg font-bold text-zinc-300">{job.role}</h2>
                <p className="text-sm text-green-600">
                  {job.company}
                  {job.client ? ` · Client: ${job.client}` : ""}
                </p>
              </div>
              <div className="text-right text-xs text-zinc-500">
                <div>{job.period}</div>
                <div>{job.location}</div>
              </div>
            </div>
            <p className="mt-3 text-sm text-zinc-400">{job.summary}</p>
            <ul className="mt-3 space-y-1 text-sm text-zinc-500">
              {job.highlights.map((h) => (
                <li key={h} className="flex gap-2">
                  <span className="text-green-600">›</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              {job.stack.map((tech) => (
                <span key={tech} className="chip text-xs">
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
