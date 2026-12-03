'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Experiment } from '@/types';

interface ExperimentCardProps {
  experiment: Experiment;
  index?: number;
}

export default function ExperimentCard({ experiment, index = 0 }: ExperimentCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
    >
      <Link href={experiment.href} className="group block">
        <div
          className="p-6 rounded-2xl transition-all duration-300 group-hover:shadow-sm"
          style={{ border: '1px solid #E7E7E3', backgroundColor: '#FFFFFF' }}
        >
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <span className="text-2xl">{experiment.emoji}</span>
              <span
                className="text-xs font-medium tracking-widest"
                style={{ color: '#777777' }}
              >
                {experiment.number}
              </span>
            </div>
            <span
              className="opacity-0 group-hover:opacity-100 transition-opacity duration-200"
              style={{ color: '#777777' }}
            >
              <ArrowUpRight size={16} />
            </span>
          </div>

          <h3 className="text-base font-semibold text-[#171717] mb-2 tracking-tight">
            {experiment.name}
          </h3>
          <p className="text-sm leading-relaxed" style={{ color: '#777777' }}>
            {experiment.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {experiment.tags.map(tag => (
              <span
                key={tag}
                className="text-xs px-2 py-0.5 rounded-full"
                style={{ background: '#F0F0EE', color: '#777777' }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
