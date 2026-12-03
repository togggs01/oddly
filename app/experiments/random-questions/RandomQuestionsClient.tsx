'use client';

import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCw } from 'lucide-react';
import { questions, Question, QuestionCategory } from '@/data/questions';
import { randomItem } from '@/lib/random';
import CategoryBadge from '@/components/ui/CategoryBadge';
import ShareButtons from '@/components/ui/ShareButtons';

const categories: (QuestionCategory | 'All')[] = [
  'All',
  'Deep Thoughts',
  'Weird Questions',
  'Hypothetical Situations',
  'Friendship',
  'Life',
  'Random',
];

function getFiltered(cat: QuestionCategory | 'All'): Question[] {
  return cat === 'All' ? questions : questions.filter(q => q.category === cat);
}

export default function RandomQuestionsClient() {
  const [category, setCategory] = useState<QuestionCategory | 'All'>('All');
  const [current, setCurrent] = useState<Question | null>(null);
  const [key, setKey] = useState(0);
  const [saved, setSaved] = useState<Question[]>([]);

  useEffect(() => {
    setCurrent(randomItem(questions));
  }, []);

  const generate = useCallback(() => {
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

  const handleCategoryChange = (cat: QuestionCategory | 'All') => {
    setCategory(cat);
    const pool = getFiltered(cat);
    setCurrent(randomItem(pool));
    setKey(k => k + 1);
  };

  const handleSave = () => {
    if (!current) return;
    if (!saved.find(q => q.id === current.id)) {
      setSaved(s => [...s, current]);
    }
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
            03 — Random Questions
          </p>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-[#171717] mb-4">
            Questions for
            <br />better conversations.
          </h1>
          <p className="text-base" style={{ color: '#777777' }}>
            Use these for late-night talks, awkward silences, or solo thinking sessions.
            {' '}{questions.length} questions across {categories.length - 1} categories.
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

        {/* Question card */}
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
            <p className="text-2xl md:text-3xl font-medium leading-relaxed text-[#171717]">
              {current.content}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-12">
          <div className="flex items-center gap-3">
            <motion.button
              onClick={generate}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium cursor-pointer"
              style={{ backgroundColor: '#171717', color: '#F8F8F6' }}
            >
              <RefreshCw size={14} />
              New Question
            </motion.button>
            <button
              onClick={handleSave}
              disabled={!!saved.find(q => q.id === current.id)}
              className="text-xs px-4 py-3 rounded-full border transition-colors cursor-pointer disabled:opacity-40"
              style={{ borderColor: '#E7E7E3', color: '#777777' }}
            >
              {saved.find(q => q.id === current.id) ? 'Saved ✓' : 'Save'}
            </button>
          </div>

          <ShareButtons
            textToCopy={`"${current.content}" — from ODDLY`}
            shareTitle="Random Question — ODDLY"
            shareText={current.content}
          />
        </div>

        {/* Saved questions */}
        {saved.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm font-medium text-[#171717]">
                Saved Questions ({saved.length})
              </p>
              <button
                onClick={() => setSaved([])}
                className="text-xs"
                style={{ color: '#777777' }}
              >
                Clear all
              </button>
            </div>
            <div className="space-y-3">
              {saved.map(q => (
                <motion.div
                  key={q.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-xl"
                  style={{ backgroundColor: '#FFFFFF', border: '1px solid #E7E7E3' }}
                >
                  <p className="text-xs mb-1" style={{ color: '#777777' }}>{q.category}</p>
                  <p className="text-sm font-medium text-[#171717]">{q.content}</p>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
