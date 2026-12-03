'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ParticlesExperiment from './experiments/ParticlesExperiment';
import GravityExperiment from './experiments/GravityExperiment';
import GenerativeArtExperiment from './experiments/GenerativeArtExperiment';
import TypographyExperiment from './experiments/TypographyExperiment';

type Tab = 'particles' | 'gravity' | 'generative' | 'typography';

const tabs: { id: Tab; label: string; emoji: string; desc: string }[] = [
  { id: 'particles', label: 'Particles', emoji: '✦', desc: 'React to your cursor' },
  { id: 'gravity', label: 'Gravity', emoji: '◎', desc: 'Interactive objects' },
  { id: 'generative', label: 'Generative Art', emoji: '◈', desc: 'Random patterns' },
  { id: 'typography', label: 'Typography', emoji: 'Aa', desc: 'Text that moves' },
];

export default function DigitalExperimentsClient() {
  const [activeTab, setActiveTab] = useState<Tab>('particles');

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F8F8F6' }}>
      <div className="max-w-6xl mx-auto px-6 pt-20 pb-16">
        {/* Header */}
        <div className="mb-10">
          <p className="text-xs font-medium tracking-widest uppercase mb-3" style={{ color: '#777777' }}>
            05 — Digital Experiments
          </p>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-[#171717] mb-4">
            Visual playgrounds.
          </h1>
          <p className="text-base" style={{ color: '#777777' }}>
            Four interactive experiments. Move your cursor. Touch the screen. See what happens.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 flex-wrap mb-8">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium border transition-all duration-200 cursor-pointer"
              style={{
                borderColor: activeTab === tab.id ? '#171717' : '#E7E7E3',
                backgroundColor: activeTab === tab.id ? '#171717' : 'transparent',
                color: activeTab === tab.id ? '#F8F8F6' : '#777777',
              }}
            >
              <span>{tab.emoji}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Experiment area */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'particles' && <ParticlesExperiment />}
            {activeTab === 'gravity' && <GravityExperiment />}
            {activeTab === 'generative' && <GenerativeArtExperiment />}
            {activeTab === 'typography' && <TypographyExperiment />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
