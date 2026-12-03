'use client';

import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCw } from 'lucide-react';
import { discoveries, Discovery, DiscoveryCategory } from '@/data/discoveries';
import { randomItem } from '@/lib/random';
import CategoryBadge from '@/components/ui/CategoryBadge';
import ShareButtons from '@/components/ui/ShareButtons';

const categories: (DiscoveryCategory | 'All')[] = [
  'All',
  'Strange Fact',
  'Unexpected Question',
  'Interesting Observation',
  'Random Thought',
  'Weird Scenario',
];

function getFiltered(cat: DiscoveryCategory | 'All'): Discovery[] {
  return cat === 'All' ? discoveries : discoveries.filter(d => d.category === cat);
}

export default function RandomDiscoveryClient() {
  const [category, setCategory] = useState<DiscoveryCategory | 'All'>('All');
  const [current, setCurrent] = useState<Discovery | null>(null);
  const [key, setKey] = useState(0);

  useEffect(() => {
    setCurrent(randomItem(discoveries));
  }, []);

  const reveal = useCallback(() => {
    const pool = getFiltered(category);
    let next = randomItem(pool);
    let tries = 0;
    while (current && next.id === current.id && pool.length > 1 && tries < 5) {
      next = randomItem(pool);
      tries++;
    }
    setCurrent(next);
    setKey(k => k + 1);
  }, [category, current]);

  const handleCategoryChange = (cat: DiscoveryCategory | 'All') => {
    setCategory(cat);
    const pool = getFiltered(cat);
    setCurrent(randomItem(pool));
    setKey(k => k + 1);
  };

  if (!current) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#F8F8F6' }}>
        <div className="w-6 h-6 rounded-full border-2 border-[#171717] border-t-transparent animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F8F8F6' }}>
      <div className="max-w-3xl mx-auto px-6 pt-20 pb-32">
        {/* Header */}
        <div className="mb-12">
          <p className="text-xs font-medium tracking-widest uppercase mb-3" style={{ color: '#777777' }}>
            01 — Random Discovery
          </p>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-[#171717] mb-4">
            Discover something
            <br />you didn&#39;t expect.
          </h1>
          <p className="text-base" style={{ color: '#777777' }}>
            Strange facts, unexpected questions, random thoughts, and weird scenarios.
            Each one hand-picked for maximum unexpectedness.
          </p>
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className="text-xs font-medium px-4 py-2 rounded-full border transition-all duration-200 cursor-pointer"
              style={{
                borderColor: category === cat ? '#171717' : '#E7E7E3',
                backgroundColor: category === cat ? '#171717' : 'transparent',
                color: category === cat ? '#F8F8F6' : '#777777',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Discovery card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={key}
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.3 }}
            className="rounded-2xl p-8 md:p-12 mb-8"
            style={{ backgroundColor: '#FFFFFF', border: '1px solid #E7E7E3' }}
          >
            <div className="mb-6">
              <CategoryBadge label={current.category} />
            </div>
            <p className="text-xl md:text-2xl font-medium leading-relaxed text-[#171717]">
              {current.content}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <motion.button
            onClick={reveal}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium cursor-pointer transition-colors"
            style={{ backgroundColor: '#171717', color: '#F8F8F6' }}
          >
            <RefreshCw size={14} />
            Reveal Another
          </motion.button>

          <ShareButtons
            textToCopy={`"${current.content}" — from ODDLY`}
            shareTitle="Random Discovery — ODDLY"
            shareText={current.content}
          />
        </div>

        {/* Count */}
        <p className="mt-8 text-xs" style={{ color: '#777777' }}>
          {getFiltered(category).length} discoveries in this category
        </p>
      </div>
    </div>
  );
}
