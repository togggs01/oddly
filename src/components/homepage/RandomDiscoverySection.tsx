'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { experiments } from '@/types';
import { randomItem } from '@/lib/random';

export default function RandomDiscoverySection() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSurpriseMe = async () => {
    setLoading(true);
    const exp = randomItem(experiments);
    await new Promise(r => setTimeout(r, 400));
    router.push(exp.href);
  };

  return (
    <section
      className="px-6 py-24"
      style={{ backgroundColor: '#171717' }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
          <div className="max-w-lg">
            <p className="text-xs font-medium tracking-widest uppercase mb-4" style={{ color: '#777777' }}>
              Random Discovery
            </p>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-[#F8F8F6] mb-4">
              Something interesting
              <br />
              is waiting.
            </h2>
            <p className="text-base leading-relaxed" style={{ color: '#777777' }}>
              You don&#39;t know what it is yet.
              Neither do we. That&#39;s the point.
            </p>
          </div>

          <div className="flex flex-col items-center gap-4">
            <motion.button
              onClick={handleSurpriseMe}
              disabled={loading}
              whileHover={loading ? {} : { scale: 1.04 }}
              whileTap={loading ? {} : { scale: 0.96 }}
              className="px-10 py-5 rounded-full font-medium text-[#171717] cursor-pointer disabled:opacity-60"
              style={{ backgroundColor: '#D9FF43', fontSize: '1rem' }}
            >
              <AnimatePresence mode="wait" initial={false}>
                {loading ? (
                  <motion.span
                    key="loading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    Finding something...
                  </motion.span>
                ) : (
                  <motion.span
                    key="idle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    Surprise Me →
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
            <p className="text-xs" style={{ color: '#555' }}>
              Takes you somewhere on ODDLY
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
