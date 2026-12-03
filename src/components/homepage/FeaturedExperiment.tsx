'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

const responses = [
  "Oh. You actually clicked it.",
  "That wasn't supposed to happen.",
  "Now look what you've done.",
  "Still clicking? Bold choice.",
  "Fine. One more. That's it.",
];

export default function FeaturedExperiment() {
  const [clickCount, setClickCount] = useState(0);
  const [showResponse, setShowResponse] = useState(false);

  const handleClick = () => {
    setClickCount(c => c + 1);
    setShowResponse(true);
  };

  const response = responses[Math.min(clickCount - 1, responses.length - 1)];

  return (
    <section className="px-6 py-24" style={{ backgroundColor: '#F8F8F6' }}>
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div>
            <p className="text-xs font-medium tracking-widest uppercase mb-4" style={{ color: '#777777' }}>
              Featured Experiment
            </p>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-[#171717] mb-4">
              Don&#39;t Click This.
            </h2>
            <p className="text-base leading-relaxed mb-8" style={{ color: '#777777' }}>
              A button with one instruction. You already know you won&#39;t follow it.
              See how far down the rabbit hole goes.
            </p>
            <Link
              href="/experiments/dont-click"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#171717] border-b border-[#171717] pb-0.5 hover:opacity-60 transition-opacity"
            >
              Try the full experiment →
            </Link>
          </div>

          {/* Interactive preview */}
          <div
            className="rounded-2xl p-10 flex flex-col items-center justify-center gap-6 min-h-56"
            style={{ backgroundColor: '#FFFFFF', border: '1px solid #E7E7E3' }}
          >
            <AnimatePresence mode="wait">
              {!showResponse ? (
                <motion.p
                  key="instruction"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-sm text-center"
                  style={{ color: '#777777' }}
                >
                  Whatever you do, don&#39;t click this.
                </motion.p>
              ) : (
                <motion.p
                  key={`response-${clickCount}`}
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  className="text-sm text-center font-medium text-[#171717]"
                >
                  &ldquo;{response}&rdquo;
                </motion.p>
              )}
            </AnimatePresence>

            <motion.button
              onClick={handleClick}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-6 py-3 rounded-full text-sm font-medium cursor-pointer transition-colors"
              style={{ backgroundColor: '#171717', color: '#F8F8F6' }}
            >
              Definitely Don&#39;t Click
            </motion.button>

            {clickCount > 0 && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-xs"
                style={{ color: '#777777' }}
              >
                You&#39;ve clicked {clickCount} time{clickCount !== 1 ? 's' : ''}
              </motion.p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
