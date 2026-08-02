import type { Metadata } from "next";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
};

export default function ProjectsPage() {
  return (
    <div className="space-y-3">
      <div className="panel p-4">
        <div className="mb-1 text-sm font-semibold text-green-600 lg:text-base">
          &gt; ls ~/projects
        </div>
        <p className="text-sm text-zinc-500">
          Selected systems and product surfaces — architecture first.
        </p>
      </div>

      <div className="grid gap-2">
        {projects.map((project) => (
          <article key={project.id} className="panel p-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h2 className="text-lg font-bold text-zinc-300">{project.title}</h2>
                <p className="text-sm text-green-600">{project.client}</p>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span className="rounded border border-green-800 px-2 py-0.5 text-xs text-zinc-500">
                  {project.period}
                </span>
                <span className="rounded border border-green-900 px-2 py-0.5 text-xs text-emerald-500/80">
                  {project.category}
                </span>
              </div>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">{project.summary}</p>
            <ul className="mt-3 space-y-1 text-sm text-zinc-500">
              {project.impact.map((h) => (
                <li key={h} className="flex gap-2">
                  <span className="text-green-600">›</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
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
