'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const responses = [
  { text: "Oh. You actually clicked it.", sub: "Bold move." },
  { text: "That wasn't supposed to happen.", sub: "Yet here we are." },
  { text: "Okay. Fine. Keep going.", sub: "I expected this." },
  { text: "You are making this worse.", sub: "Just so you know." },
  { text: "Three times. Really.", sub: "I misjudged you." },
  { text: "Okay now stop.", sub: "I'm serious this time." },
  { text: "Are you entertained?", sub: "Because I'm not." },
  { text: "I knew you would come back.", sub: "Everyone comes back." },
  { text: "This is getting weird.", sub: "You're getting weird." },
  { text: "Fine. I give up telling you to stop.", sub: "You win." },
  { text: "What are you looking for?", sub: "It's not here." },
  { text: "There is no prize at the end.", sub: "Just so we're clear." },
  { text: "Some people read books.", sub: "And then there's you." },
  { text: "The button doesn't do anything special.", sub: "It just does this." },
  { text: "Still here.", sub: "Okay." },
  { text: "What if clicking it less was the answer?", sub: "Think about it." },
  { text: "At what point does curiosity become a personality trait?", sub: "Asking for a friend." },
  { text: "The button appreciates your attention.", sub: "Genuinely." },
  { text: "You have now clicked this more than most people click anything.", sub: "That's a fact." },
  { text: "Okay. I respect it.", sub: "Whatever this is, I respect it." },
  { text: "No new responses after this point.", sub: "It was always going to end here." },
];

export default function DontClickClient() {
  const [clickCount, setClickCount] = useState(0);
  const [responseKey, setResponseKey] = useState(0);
  // Defer counter rendering until after hydration to avoid DOM mismatch with AnimatePresence
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleClick = () => {
    setClickCount(c => c + 1);
    setResponseKey(k => k + 1);
  };

  const responseIndex = Math.min(clickCount - 1, responses.length - 1);
  const response = clickCount > 0 ? responses[responseIndex] : null;
  const isExhausted = clickCount > responses.length;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6" style={{ backgroundColor: '#F8F8F6' }}>
      <div className="max-w-lg w-full text-center">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <p className="text-xs font-medium tracking-widest uppercase mb-4" style={{ color: '#777777' }}>
            02 — Don&#39;t Click This
          </p>
          <AnimatePresence mode="wait">
            {!response ? (
              <motion.p
                key="initial"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-2xl md:text-3xl font-medium text-[#171717] leading-tight"
              >
                Whatever you do,
                <br />
                don&#39;t click this.
              </motion.p>
            ) : (
              <motion.div
                key={`response-${responseKey}`}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.25 }}
              >
                <p className="text-2xl md:text-3xl font-semibold text-[#171717] leading-tight mb-2">
                  &ldquo;{response.text}&rdquo;
                </p>
                <p className="text-base" style={{ color: '#777777' }}>
                  {response.sub}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* The button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="mb-10"
        >
          <motion.button
            onClick={handleClick}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            className="px-10 py-5 rounded-full text-base font-medium cursor-pointer"
            style={{
              backgroundColor: isExhausted ? '#E7E7E3' : '#171717',
              color: isExhausted ? '#777777' : '#F8F8F6',
            }}
          >
            Definitely Don&#39;t Click
          </motion.button>
        </motion.div>

        {/* Click counter — only rendered client-side to avoid hydration mismatch */}
        {mounted && (
          <AnimatePresence>
            {clickCount > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center gap-2"
              >
                <p className="text-sm" style={{ color: '#777777' }}>
                  You&#39;ve clicked this{' '}
                  <span className="font-semibold text-[#171717]">{clickCount}</span>{' '}
                  time{clickCount !== 1 ? 's' : ''}.
                </p>

                {/* Progress dots */}
                <div className="flex gap-1.5 flex-wrap justify-center max-w-xs mt-2">
                  {Array.from({ length: Math.min(clickCount, responses.length) }).map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-1.5 h-1.5 rounded-full"
                      style={{
                        backgroundColor:
                          i === Math.min(clickCount - 1, responses.length - 1)
                            ? '#171717'
                            : '#E7E7E3',
                      }}
                    />
                  ))}
                </div>

                {clickCount >= responses.length && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-xs mt-2"
                    style={{ color: '#777777' }}
                  >
                    You found all {responses.length} responses. Impressive.
                  </motion.p>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}
