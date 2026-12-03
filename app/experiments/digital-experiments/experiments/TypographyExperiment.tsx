'use client';

import { useRef, useState } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';

const words = [
  'Strange',
  'Curious',
  'Unexpected',
  'Odd',
  'Interesting',
  'Different',
  'Alive',
];

export default function TypographyExperiment() {
  const [currentWord, setCurrentWord] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 100, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 100, damping: 20 });

  const skewX = useTransform(springX, [-1, 1], [-8, 8]);
  const skewY = useTransform(springY, [-1, 1], [-3, 3]);
  const scale = useTransform(springX, [-1, 0, 1], [0.95, 1, 0.95]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid #E7E7E3' }}>
      <div className="px-6 py-4 flex justify-between items-center" style={{ borderBottom: '1px solid #E7E7E3', backgroundColor: '#FFFFFF' }}>
        <div>
          <p className="text-sm font-medium text-[#171717]">Interactive Typography</p>
          <p className="text-xs" style={{ color: '#777777' }}>Move your cursor over the text</p>
        </div>
        <div className="flex gap-2">
          {words.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentWord(i)}
              className="w-2 h-2 rounded-full transition-colors cursor-pointer"
              style={{ backgroundColor: i === currentWord ? '#171717' : '#E7E7E3' }}
            />
          ))}
        </div>
      </div>
      <div
        ref={containerRef}
        className="w-full flex flex-col items-center justify-center select-none cursor-crosshair"
        style={{ height: '480px', backgroundColor: '#FAFAF8' }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <motion.div
          style={{ skewX, skewY, scale }}
          className="text-center px-4"
        >
          <motion.p
            key={currentWord}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="font-semibold tracking-tight text-[#171717] leading-none"
            style={{ fontSize: 'clamp(4rem, 15vw, 10rem)' }}
          >
            {words[currentWord]}
          </motion.p>
        </motion.div>

        <div className="flex gap-3 mt-10">
          {words.map((word, i) => (
            <button
              key={word}
              onClick={() => setCurrentWord(i)}
              className="text-xs font-medium transition-all duration-200 cursor-pointer"
              style={{ color: i === currentWord ? '#171717' : '#E7E7E3' }}
            >
              {word}
            </button>
          ))}
        </div>

        <p className="mt-6 text-xs" style={{ color: '#E7E7E3' }}>
          Move cursor to deform
        </p>
      </div>
    </div>
  );
}
