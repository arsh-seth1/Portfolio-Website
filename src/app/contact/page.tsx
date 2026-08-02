import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <div className="space-y-3">
      <div className="panel p-4">
        <div className="mb-1 text-sm font-semibold text-green-600 lg:text-base">
          &gt; mail --init
        </div>
        <p className="text-sm text-zinc-500">
          Open a channel — roles, collaborations, or architecture conversations.
        </p>
      </div>

      <div className="panel mx-auto max-w-xl p-6">
        <div className="mb-4 flex items-center gap-1.5 text-sm text-green-600 lg:text-base">
          <span>&gt;</span>
          <span>~$ connect --to arsh</span>
          <span className="animate-blink">█</span>
        </div>

        <p className="text-sm leading-relaxed text-zinc-400 lg:text-base">
          I&apos;m currently building AI-backed product systems at{" "}
          <span className="text-green-500">Fractal Analytics</span> (Philips). Prefer LinkedIn
          for the first ping — include context and I&apos;ll respond promptly.
        </p>

        <div className="mt-6 space-y-2 font-mono text-sm">
          <div className="flex gap-2">
            <span className="w-20 shrink-0 text-green-500">user</span>
            <span className="text-zinc-500">~</span>
            <span className="text-zinc-300">{siteConfig.name}</span>
          </div>
          <div className="flex gap-2">
            <span className="w-20 shrink-0 text-green-500">tz</span>
            <span className="text-zinc-500">~</span>
            <span className="text-zinc-300">{siteConfig.timezone}</span>
          </div>
          <div className="flex gap-2">
            <span className="w-20 shrink-0 text-green-500">channel</span>
            <span className="text-zinc-500">~</span>
            <a
              href={siteConfig.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-300 underline decoration-green-800 underline-offset-4 transition-colors hover:text-green-400"
            >
              linkedin.com/in/arshseth45
            </a>
          </div>
        </div>

        <a
          href={siteConfig.social.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex rounded-lg border-2 border-green-600 px-4 py-2 text-sm text-green-500 transition-all hover:scale-105 hover:border-green-400 hover:text-green-400"
        >
          &gt; open LinkedIn
        </a>
      </div>
    </div>
  );
}
