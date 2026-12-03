'use client';

import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCw } from 'lucide-react';
import { messages, Message, MessageCategory } from '@/data/messages';
import { randomItem } from '@/lib/random';
import CategoryBadge from '@/components/ui/CategoryBadge';
import ShareButtons from '@/components/ui/ShareButtons';

const categories: (MessageCategory | 'All')[] = [
  'All',
  'When You Feel Lost',
  'When You Need Motivation',
  'When You Feel Lonely',
  'When You Need a Smile',
  'A Random Reminder',
];

function getFiltered(cat: MessageCategory | 'All'): Message[] {
  return cat === 'All' ? messages : messages.filter(m => m.category === cat);
}

export default function MessageClient() {
  const [category, setCategory] = useState<MessageCategory | 'All'>('All');
  const [current, setCurrent] = useState<Message | null>(null);
  const [key, setKey] = useState(0);

  useEffect(() => {
    setCurrent(randomItem(messages));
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

  const handleCategoryChange = (cat: MessageCategory | 'All') => {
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
      <div className="max-w-2xl mx-auto px-6 pt-20 pb-32">
        {/* Header */}
        <div className="mb-12">
          <p className="text-xs font-medium tracking-widest uppercase mb-3" style={{ color: '#777777' }}>
            06 — A Message For You
          </p>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-[#171717] mb-4">
            You didn&#39;t know
            <br />you needed this.
          </h1>
          <p className="text-base" style={{ color: '#777777' }}>
            {messages.length} messages. Honest, direct, and without sentiment.
            Whatever you are carrying today, there is probably something here for you.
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

        {/* Message card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={key}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className="rounded-2xl p-10 md:p-14 mb-8 text-center"
            style={{ backgroundColor: '#171717' }}
          >
            <div className="mb-6 flex justify-center">
              <CategoryBadge
                label={current.category}
                className="!text-[#777777] !text-[10px]"
              />
            </div>
            <p className="text-xl md:text-2xl font-medium leading-relaxed" style={{ color: '#F8F8F6' }}>
              {current.content}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <motion.button
            onClick={generate}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium cursor-pointer"
            style={{ backgroundColor: '#D9FF43', color: '#171717' }}
          >
            <RefreshCw size={14} />
            Another Message
          </motion.button>

          <ShareButtons
            textToCopy={`"${current.content}" — from ODDLY`}
            shareTitle="A Message For You — ODDLY"
            shareText={current.content}
          />
        </div>

        {/* Stats */}
        <div className="mt-12 pt-8" style={{ borderTop: '1px solid #E7E7E3' }}>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {categories.slice(1).map(cat => (
              <div
                key={cat}
                className="text-center p-3 rounded-xl cursor-pointer transition-opacity hover:opacity-70"
                style={{ backgroundColor: '#FFFFFF', border: '1px solid #E7E7E3' }}
                onClick={() => handleCategoryChange(cat as MessageCategory)}
              >
                <p className="text-lg font-semibold text-[#171717]">
                  {getFiltered(cat as MessageCategory).length}
                </p>
                <p className="text-xs mt-1 leading-tight" style={{ color: '#777777' }}>
                  {cat}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
