'use client';

import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { getSynth } from '@/utils/audioSynth';

export default function Chapter12() {
  useEffect(() => {
    getSynth().setChapterMood('drama');
  }, []);

  const messages = [
    "I never said this out loud.",
    "You probably don't remember this day.",
    "But I do.",
    "Some memories never fade."
  ];

  return (
    <section className="bg-black text-white min-h-[120vh] w-full flex flex-col justify-center items-center py-20 px-6 relative overflow-hidden border-t border-zinc-900">
      {/* Absolute dark void */}
      <div className="absolute inset-0 bg-radial-gradient(circle_at_center,rgba(10,10,10,0.95)_0%,#000000_100%) pointer-events-none" />

      <div className="max-w-xl w-full flex flex-col gap-28 z-10 relative">
        {/* Subtitle */}
        <div className="text-center mb-6">
          <span className="text-[10px] uppercase tracking-[0.3em] text-zinc-600 font-mono">
            Chapter 12 // Reflections
          </span>
        </div>

        {/* Fading message flow */}
        {messages.map((msg, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 0.85, y: 0 }}
            viewport={{ once: true, margin: "-120px" }}
            transition={{ duration: 1.5, ease: "easeOut", delay: index * 0.1 }}
            className="text-center"
          >
            <p className="font-serif italic text-xl md:text-2xl font-light tracking-wide text-zinc-300 leading-relaxed">
              &ldquo;{msg}&rdquo;
            </p>
          </motion.div>
        ))}

        <div className="h-20" />
      </div>
    </section>
  );
}
