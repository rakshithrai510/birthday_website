'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { getSynth } from '@/utils/audioSynth';

interface ChildhoodWallProps {
  manifest: any;
}

export default function ChildhoodWall({ manifest }: ChildhoodWallProps) {
  const images = manifest?.['her childhood']?.images || [];

  const captions = [
    "A quiet spark in BC Road...",
    "Childish giggles & early smiles...",
    "Born on 18 June 2002..."
  ];

  const handleHover = () => {
    const synth = getSynth();
    synth.playNote(523.25, 0.4, 'sine'); // Soft high C note for chimes
  };

  return (
    <section className="min-h-screen py-24 px-6 md:px-12 bg-gradient-to-b from-black via-zinc-950 to-zinc-950 flex flex-col justify-center relative overflow-hidden border-b border-zinc-900">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(251,191,36,0.02),transparent_60%)] pointer-events-none" />
      <div className="absolute top-1/2 left-1/4 w-72 h-72 rounded-full bg-amber-500/5 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full flex flex-col md:flex-row items-center gap-12 z-10">
        
        {/* Left text description */}
        <div className="flex flex-col gap-4 text-left max-w-md shrink-0">
          <span className="text-xs font-mono font-bold tracking-widest text-amber-500 uppercase">
            PROLOGUE // BC ROAD
          </span>
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-white font-sans">
            The Childish Spark
          </h2>
          <p className="text-zinc-400 text-xs md:text-sm leading-relaxed font-light font-sans">
            Every beautiful story has a beginning. Long before the college gates, the late-night chats, and the shared rides, your journey started here. A cute, playful girl carrying a quiet maturity that would one day draw people closer to you.
          </p>
        </div>

        {/* Right polaroids grid */}
        <div className="flex-1 w-full grid grid-cols-1 sm:grid-cols-3 gap-8 justify-center items-center">
          {images.map((img: any, idx: number) => {
            // Semi-random default tilts
            const rotations = [-4, 5, -2];
            const rot = rotations[idx % rotations.length];
            const cap = captions[idx % captions.length];

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.2 }}
                whileHover={{ 
                  scale: 1.05, 
                  rotate: 0,
                  boxShadow: "0 20px 40px rgba(251, 191, 36, 0.08)"
                }}
                onMouseEnter={handleHover}
                className="bg-zinc-900 border border-zinc-800 p-4 pb-8 rounded-sm shadow-xl flex flex-col items-center justify-center cursor-pointer relative"
                style={{
                  transform: `rotate(${rot}deg)`,
                }}
              >
                {/* Photo frame */}
                <div className="w-full aspect-square overflow-hidden bg-black rounded-sm border border-zinc-800 relative group">
                  <img
                    src={img.path}
                    alt={cap}
                    className="w-full h-full object-cover filter sepia-[0.35] saturate-[0.8] brightness-[0.9] group-hover:scale-103 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
                </div>

                {/* Handwritten-style Caption */}
                <span className="font-serif italic text-xs md:text-sm text-zinc-350 tracking-wide mt-5 text-center font-light drop-shadow-sm select-none">
                  {cap}
                </span>

                {/* Polaroid pin decoration */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-zinc-800/40 border border-zinc-700 backdrop-blur-sm shadow flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-amber-500/60" />
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
