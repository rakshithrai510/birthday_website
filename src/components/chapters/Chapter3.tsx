'use client';

import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { getSynth } from '@/utils/audioSynth';

interface Chapter3Props {
  images: any[];
}

export default function Chapter3({ images }: Chapter3Props) {
  useEffect(() => {
    // When chapter loads/scalls, play a nostalgic chord and warm up the background
    const synth = getSynth();
    synth.setChapterMood('nostalgia');
    
    // Play sequence of notes
    synth.playChordNostalgia();
    const t1 = setTimeout(() => synth.playChordWarm(), 4000);
    const t2 = setTimeout(() => synth.playChordDreamy(), 8000);
    
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  // Standard fallback childhood photos in case of any manifest issues
  const childhoodPhotos = images && images.length > 0 ? images : [
    { path: 'https://res.cloudinary.com/dyni5v6kd/image/upload/v1781716627/pallaflix/her%20childhood/IMG_20250823_100859.avif' },
    { path: 'https://res.cloudinary.com/dyni5v6kd/image/upload/v1781716630/pallaflix/her%20childhood/IMG_20250823_101012.avif' }
  ];

  return (
    <section className="min-h-screen w-full flex flex-col items-center justify-center bg-zinc-950 text-white relative py-20 px-6 overflow-hidden">
      {/* Warm ambient radial gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,92,26,0.15)_0%,rgba(0,0,0,0.85)_80%)] pointer-events-none" />

      <div className="max-w-4xl w-full flex flex-col items-center gap-12 z-10">
        <div className="text-center flex flex-col gap-3 max-w-xl animate-fade-in">
          <span className="text-xs uppercase tracking-widest text-amber-500/80 font-mono">Chapter 3</span>
          <h2 className="text-3xl md:text-4xl font-serif tracking-tight text-amber-100">The Beginning</h2>
          <p className="text-zinc-400 text-sm font-light leading-relaxed">
            Every story has a starting point. Long before the chaos of today, there was a little girl with a heart full of wonder.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-12 items-center justify-center w-full mt-4">
          {childhoodPhotos.map((img, index) => {
            const tilt = index === 0 ? -4 : 3;
            const caption = index === 0 ? "A tiny spark of joy..." : "...ready to take on the world.";
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.2, delay: index * 0.4, ease: "easeOut" }}
                style={{ rotate: tilt }}
                className="bg-zinc-100 text-zinc-800 p-4 pb-8 rounded shadow-2xl max-w-[280px] w-full border border-zinc-200/50 flex flex-col gap-4 group transition-all duration-500 hover:scale-[1.03] hover:rotate-0"
              >
                {/* Polaroid Image Container with slow zoom on hover */}
                <div className="aspect-square w-full overflow-hidden bg-zinc-300 rounded-sm relative shadow-inner">
                  <motion.img
                    src={img.path}
                    alt="Childhood memory"
                    initial={{ scale: 1.15 }}
                    whileInView={{ scale: 1 }}
                    transition={{ duration: 12, ease: "easeOut" }}
                    className="w-full h-full object-cover filter sepia-[0.3] brightness-[0.95] contrast-[1.05] grayscale-[0.05]"
                  />
                  {/* Subtle warm glow overlay */}
                  <div className="absolute inset-0 bg-amber-500/5 mix-blend-color-burn" />
                </div>

                {/* Polaroid Caption */}
                <div className="text-center">
                  <p className="font-serif italic text-amber-900/80 text-sm md:text-base tracking-wide select-none">
                    {caption}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.2, duration: 1 }}
          className="mt-8 font-serif italic text-zinc-500 text-xs tracking-wider"
        >
          - Two memories, frozen in time -
        </motion.div>
      </div>
    </section>
  );
}
