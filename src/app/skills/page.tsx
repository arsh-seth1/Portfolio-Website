import type { Metadata } from "next";
import { skillCategories } from "@/data/skills";
import { certifications, education } from "@/data/education";

export const metadata: Metadata = {
  title: "Skills",
};

export default function SkillsPage() {
  return (
    <div className="space-y-3">
      <div className="panel p-4">
        <div className="mb-1 text-sm font-semibold text-green-600 lg:text-base">
          &gt; tree ~/skills
        </div>
        <p className="text-sm text-zinc-500">
          Frontend systems, backend services, cloud, and applied AI.
        </p>
      </div>

      <div className="grid gap-2 md:grid-cols-2">
        {skillCategories.map((group) => (
          <section key={group.id} className="panel p-4">
            <h2 className="mb-3 text-sm font-semibold text-green-600">
              &gt; {group.title.toLowerCase().replace(/\s+/g, "-")}
            </h2>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((item) => (
                <span key={item} className="chip">
                  {item}
                </span>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="grid gap-2 xl:grid-cols-2">
        <section className="panel p-4">
          <h2 className="mb-3 text-sm font-semibold text-green-600">&gt; cat ~/education.md</h2>
          <div className="space-y-4">
            {education.map((ed) => (
              <div key={ed.id}>
                <div className="font-bold text-zinc-300">
                  {ed.degree} · {ed.field}
                </div>
                <div className="text-sm text-green-600">{ed.institution}</div>
                <div className="text-xs text-zinc-500">
                  {ed.period} · {ed.location}
                </div>
                {ed.note ? <p className="mt-1 text-sm text-zinc-400">{ed.note}</p> : null}
              </div>
            ))}
          </div>
        </section>

        <section className="panel p-4">
          <h2 className="mb-3 text-sm font-semibold text-green-600">&gt; ls ~/certs</h2>
          <ul className="space-y-3">
            {certifications.map((cert) => (
              <li key={cert.id} className="border-b border-green-900/60 pb-3 last:border-0">
                <div className="font-bold text-zinc-300">{cert.title}</div>
                <div className="text-sm text-zinc-500">{cert.issuer}</div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
