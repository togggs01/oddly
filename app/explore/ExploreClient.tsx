'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { experiments } from '@/types';
import ExperimentCard from '@/components/ui/ExperimentCard';
import { randomItem } from '@/lib/random';

export default function ExploreClient() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSurprise = async () => {
    setLoading(true);
    const exp = randomItem(experiments);
    await new Promise(r => setTimeout(r, 300));
    router.push(exp.href);
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F8F8F6' }}>
      <div className="max-w-6xl mx-auto px-6 pt-20 pb-32">
        {/* Header */}
        <div className="mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs font-medium tracking-widest uppercase mb-4"
            style={{ color: '#777777' }}
          >
            Explore
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-semibold tracking-tight text-[#171717] mb-6"
          >
            Everything is
            <br />
            unexpected here.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg max-w-lg"
            style={{ color: '#777777' }}
          >
            Seven experiments. Each one is different. None of them are what you expect.
          </motion.p>
        </div>

        {/* Random button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-16 p-8 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
          style={{ backgroundColor: '#171717' }}
        >
          <div>
            <p className="text-sm font-medium mb-1" style={{ color: '#D9FF43' }}>
              Can&apos;t decide?
            </p>
            <p className="text-xl font-semibold text-[#F8F8F6]">
              Let ODDLY choose for you.
            </p>
          </div>
          <button
            onClick={handleSurprise}
            disabled={loading}
            className="px-7 py-3.5 rounded-full text-sm font-medium cursor-pointer disabled:opacity-60 hover:scale-105 active:scale-95 transition-transform"
            style={{ backgroundColor: '#D9FF43', color: '#171717' }}
          >
            {loading ? 'Going somewhere...' : 'Surprise Me →'}
          </button>
        </motion.div>

        {/* Experiments grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {experiments.map((exp, i) => (
            <ExperimentCard key={exp.id} experiment={exp} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
