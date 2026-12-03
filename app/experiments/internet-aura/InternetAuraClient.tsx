'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { auraQuestions, auraResults, calculateAuraResult, AuraResult } from '@/data/personalities';
import ShareButtons from '@/components/ui/ShareButtons';

type Phase = 'intro' | 'quiz' | 'result';

export default function InternetAuraClient() {
  const [phase, setPhase] = useState<Phase>('intro');
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [result, setResult] = useState<AuraResult | null>(null);
  const resultCardRef = useRef<HTMLDivElement>(null);

  const totalQuestions = auraQuestions.length;
  const progress = (currentQ / totalQuestions) * 100;

  const handleAnswer = (value: string) => {
    const q = auraQuestions[currentQ];
    const newAnswers = { ...answers, [q.id]: value };
    setAnswers(newAnswers);

    if (currentQ < totalQuestions - 1) {
      setCurrentQ(c => c + 1);
    } else {
      const r = calculateAuraResult(newAnswers);
      setResult(r);
      setPhase('result');
    }
  };

  const retake = () => {
    setPhase('intro');
    setCurrentQ(0);
    setAnswers({});
    setResult(null);
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F8F8F6' }}>
      <div className="max-w-2xl mx-auto px-6 pt-20 pb-32">
        <AnimatePresence mode="wait">
          {/* Intro */}
          {phase === 'intro' && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
            >
              <p className="text-xs font-medium tracking-widest uppercase mb-4" style={{ color: '#777777' }}>
                04 — Your Internet Aura
              </p>
              <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-[#171717] mb-6">
                What&#39;s your
                <br />internet aura?
              </h1>
              <p className="text-base leading-relaxed mb-4" style={{ color: '#777777' }}>
                Ten questions. One unexpectedly accurate result. No data collected, no login required —
                the entire quiz runs in your browser.
              </p>
              <p className="text-sm mb-10" style={{ color: '#777777' }}>
                Takes about 2 minutes. {auraResults.length} possible outcomes.
              </p>

              {/* Teaser of results */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
                {auraResults.map(r => (
                  <div
                    key={r.id}
                    className="p-3 rounded-xl text-center"
                    style={{ backgroundColor: r.color, border: '1px solid #E7E7E3' }}
                  >
                    <p className="text-xl mb-1">{r.emoji}</p>
                    <p className="text-xs font-medium text-[#171717] leading-tight">{r.title}</p>
                  </div>
                ))}
              </div>

              <motion.button
                onClick={() => setPhase('quiz')}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 rounded-full text-sm font-medium cursor-pointer"
                style={{ backgroundColor: '#171717', color: '#F8F8F6' }}
              >
                Start the Quiz →
              </motion.button>
            </motion.div>
          )}

          {/* Quiz */}
          {phase === 'quiz' && (
            <motion.div
              key={`quiz-${currentQ}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {/* Progress */}
              <div className="mb-10">
                <div className="flex justify-between items-center mb-3">
                  <p className="text-xs font-medium" style={{ color: '#777777' }}>
                    Question {currentQ + 1} of {totalQuestions}
                  </p>
                  <p className="text-xs" style={{ color: '#777777' }}>
                    {Math.round(progress)}%
                  </p>
                </div>
                <div className="h-1 rounded-full" style={{ backgroundColor: '#E7E7E3' }}>
                  <motion.div
                    className="h-1 rounded-full"
                    style={{ backgroundColor: '#171717' }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </div>

              <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-[#171717] mb-8 leading-tight">
                {auraQuestions[currentQ].question}
              </h2>

              <div className="space-y-3">
                {auraQuestions[currentQ].options.map((opt, i) => (
                  <motion.button
                    key={opt.value}
                    onClick={() => handleAnswer(opt.value)}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    whileHover={{ x: 4 }}
                    className="w-full text-left p-4 rounded-xl border transition-all duration-200 cursor-pointer group"
                    style={{ borderColor: '#E7E7E3', backgroundColor: '#FFFFFF' }}
                  >
                    <span className="text-sm font-medium text-[#171717] leading-relaxed group-hover:opacity-70">
                      {opt.label}
                    </span>
                  </motion.button>
                ))}
              </div>

              {currentQ > 0 && (
                <button
                  onClick={() => setCurrentQ(c => c - 1)}
                  className="mt-6 text-xs"
                  style={{ color: '#777777' }}
                >
                  ← Go back
                </button>
              )}
            </motion.div>
          )}

          {/* Result */}
          {phase === 'result' && result && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <p className="text-xs font-medium tracking-widest uppercase mb-8" style={{ color: '#777777' }}>
                Your Result
              </p>

              {/* Result card — downloadable */}
              <div ref={resultCardRef}>
                <div
                  className="rounded-2xl p-8 md:p-10 mb-8"
                  style={{ backgroundColor: result.color, border: '1px solid #E7E7E3' }}
                >
                  <div className="flex items-start justify-between mb-6">
                    <span className="text-5xl">{result.emoji}</span>
                    <span
                      className="text-xs font-medium tabular-nums"
                      style={{ color: '#777777' }}
                    >
                      Aura {result.number}
                    </span>
                  </div>

                  <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-[#171717] mb-4">
                    {result.title}
                  </h2>

                  <p className="text-base leading-relaxed text-[#171717] mb-6">
                    {result.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {result.characteristics.map(c => (
                      <span
                        key={c}
                        className="text-xs px-3 py-1 rounded-full font-medium"
                        style={{ backgroundColor: 'rgba(23,23,23,0.08)', color: '#171717' }}
                      >
                        {c}
                      </span>
                    ))}
                  </div>

                  <p className="text-xs mt-6" style={{ color: '#777777' }}>
                    ODDLY — Your Internet Aura
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-10">
                <button
                  onClick={retake}
                  className="text-sm font-medium px-6 py-3 rounded-full border cursor-pointer hover:bg-[#F0F0EE] transition-colors"
                  style={{ borderColor: '#E7E7E3', color: '#171717' }}
                >
                  Retake Quiz
                </button>
                <ShareButtons
                  textToCopy={`I got "${result.title}" on ODDLY's Internet Aura quiz. ${result.description}`}
                  shareTitle={`My Internet Aura: ${result.title}`}
                  shareText={`I got "${result.title}" — ${result.description.slice(0, 100)}...`}
                  downloadRef={resultCardRef}
                  downloadFilename={`oddly-aura-${result.id}.png`}
                />
              </div>

              {/* Other results teaser */}
              <div>
                <p className="text-sm font-medium text-[#171717] mb-4">Other possible results</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {auraResults
                    .filter(r => r.id !== result.id)
                    .slice(0, 4)
                    .map(r => (
                      <div
                        key={r.id}
                        className="p-3 rounded-xl text-center opacity-60"
                        style={{ backgroundColor: r.color, border: '1px solid #E7E7E3' }}
                      >
                        <p className="text-lg mb-1">{r.emoji}</p>
                        <p className="text-xs font-medium text-[#171717] leading-tight">{r.title}</p>
                      </div>
                    ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
