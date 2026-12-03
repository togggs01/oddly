import type { Metadata } from "next";
import Link from "next/link";
import { experiments } from "@/types";

export const metadata: Metadata = {
  title: "Experiments",
  description: "All ODDLY experiments in one place.",
};

export default function ExperimentsPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F8F8F6' }}>
      <div className="max-w-6xl mx-auto px-6 pt-20 pb-32">
        <div className="mb-16">
          <p className="text-xs font-medium tracking-widest uppercase mb-4" style={{ color: '#777777' }}>
            All Experiments
          </p>
          <h1 className="text-5xl md:text-6xl font-semibold tracking-tight text-[#171717] mb-6">
            Seven ways to
            <br />get curious.
          </h1>
        </div>

        <div className="space-y-0" style={{ borderTop: '1px solid #E7E7E3' }}>
          {experiments.map((exp) => (
            <Link key={exp.id} href={exp.href} className="group block" style={{ borderBottom: '1px solid #E7E7E3' }}>
              <div className="py-6 flex items-center justify-between gap-4 group-hover:pl-2 transition-all duration-300">
                <div className="flex items-center gap-6">
                  <span className="text-xs font-medium tabular-nums w-6" style={{ color: '#777777' }}>
                    {exp.number}
                  </span>
                  <span className="text-xl">{exp.emoji}</span>
                  <div>
                    <p className="text-base font-semibold text-[#171717] tracking-tight">
                      {exp.name}
                    </p>
                    <p className="text-sm mt-0.5 hidden md:block" style={{ color: '#777777' }}>
                      {exp.description}
                    </p>
                  </div>
                </div>
                <span className="text-sm font-medium flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity text-[#171717]">
                  Try it →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
