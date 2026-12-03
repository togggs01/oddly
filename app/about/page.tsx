import type { Metadata } from "next";
import Link from "next/link";
import { experiments } from "@/types";

export const metadata: Metadata = {
  title: "About",
  description: "What is ODDLY? A collection of unexpected digital experiences.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F8F8F6' }}>
      <div className="max-w-3xl mx-auto px-6 pt-20 pb-32">
        {/* Header */}
        <div className="mb-16">
          <p className="text-xs font-medium tracking-widest uppercase mb-4" style={{ color: '#777777' }}>
            About
          </p>
          <h1 className="text-5xl md:text-6xl font-semibold tracking-tight text-[#171717] mb-8">
            A little strange.
            <br />
            A little unexpected.
          </h1>
          <div
            className="h-px w-full mb-10"
            style={{ backgroundColor: '#E7E7E3' }}
          />
        </div>

        {/* Body */}
        <div className="space-y-8 max-w-2xl">
          <p className="text-lg leading-relaxed text-[#171717]">
            ODDLY is an interactive digital playground. It is not a product,
            a tool, or a service. It is a collection of small experiments
            designed to make you curious, make you think, and occasionally
            make you smile in a way that is hard to explain.
          </p>

          <p className="text-base leading-relaxed" style={{ color: '#777777' }}>
            The internet contains an extraordinary amount of things that exist
            just because someone found them interesting enough to build.
            ODDLY is in that category. Every experiment here was made with
            one purpose: to give you a moment that felt worth having.
          </p>

          <p className="text-base leading-relaxed" style={{ color: '#777777' }}>
            There is no database. No login. No tracking. No algorithm deciding
            what to show you next. The entire thing runs in your browser.
            Everything is local, transparent, and designed to disappear
            the moment you close the tab — except the memory of it.
          </p>

          <div
            className="p-6 rounded-2xl"
            style={{ backgroundColor: '#FFFFFF', border: '1px solid #E7E7E3' }}
          >
            <p className="text-sm font-medium text-[#171717] mb-2">
              Technical transparency
            </p>
            <ul className="text-sm space-y-1.5" style={{ color: '#777777' }}>
              <li>✦ Built with Next.js, TypeScript, and Tailwind CSS</li>
              <li>✦ Animations via Framer Motion</li>
              <li>✦ Zero database, zero authentication, zero external APIs</li>
              <li>✦ All quiz scoring happens locally in your browser</li>
              <li>✦ Nothing you do here is stored anywhere</li>
            </ul>
          </div>

          <p className="text-base leading-relaxed" style={{ color: '#777777' }}>
            If you feel like sharing something you found here, the share buttons
            work. If you want to send it to a friend, the URLs work. If you
            just want to close the tab and move on, that works too.
          </p>

          <p className="text-xl font-medium text-[#171717]">
            Stay curious. Stay weird.
          </p>
        </div>

        {/* Experiments list */}
        <div className="mt-20">
          <p className="text-xs font-medium tracking-widest uppercase mb-8" style={{ color: '#777777' }}>
            All {experiments.length} Experiments
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {experiments.map(exp => (
              <Link
                key={exp.id}
                href={exp.href}
                className="group flex items-center gap-4 p-4 rounded-xl border transition-all duration-200 hover:border-[#171717]"
                style={{ borderColor: '#E7E7E3', backgroundColor: '#FFFFFF' }}
              >
                <span className="text-2xl">{exp.emoji}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[#171717]">{exp.name}</p>
                  <p className="text-xs truncate" style={{ color: '#777777' }}>{exp.description}</p>
                </div>
                <span className="text-xs opacity-0 group-hover:opacity-100 transition-opacity text-[#171717]">→</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
