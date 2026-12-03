'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { experiments } from '@/types';

export default function ExploreSection() {
  return (
    <section className="px-6 py-24" style={{ backgroundColor: '#F8F8F6' }}>
      <div className="max-w-6xl mx-auto">
        <div
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
          style={{ borderBottom: '1px solid #E7E7E3', paddingBottom: '2rem' }}
        >
          <div>
            <p className="text-xs font-medium tracking-widest uppercase mb-3" style={{ color: '#777777' }}>
              All Experiments
            </p>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-[#171717]">
              Pick your<br />curiosity.
            </h2>
          </div>
          <Link
            href="/experiments"
            className="text-sm font-medium text-[#171717] flex items-center gap-1 hover:opacity-60 transition-opacity"
          >
            View all →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {experiments.map((exp, i) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <Link href={exp.href} className="group block h-full">
                <div
                  className="p-6 rounded-2xl h-full flex flex-col transition-all duration-300 group-hover:-translate-y-0.5 group-hover:shadow-sm"
                  style={{
                    border: '1px solid #E7E7E3',
                    backgroundColor: '#FFFFFF',
                  }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <span className="text-3xl">{exp.emoji}</span>
                    <span className="text-xs font-medium tabular-nums" style={{ color: '#E7E7E3' }}>
                      {exp.number}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-[#171717] mb-2 tracking-tight">
                    {exp.name}
                  </h3>
                  <p className="text-sm leading-relaxed flex-1" style={{ color: '#777777' }}>
                    {exp.description}
                  </p>
                  <div className="mt-4 text-xs font-medium text-[#171717] flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    Try it →
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
