'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getSynth } from '@/utils/audioSynth';
import { Play, Sparkles, X } from 'lucide-react';

interface ComicGridProps {
  manifest: any;
}

export default function ComicGrid({ manifest }: ComicGridProps) {
  const allImages = manifest?.['her funny pics']?.images || [];
  const [visibleCount, setVisibleCount] = useState(9);
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);

  const bubbleTexts = [
    "Silly! 😂", "Cute! ❤️", "Derp Face! 🤪", "Stop taking pics! 😠",
    "Sleepy... 🥱", "Hair Puller! 💇‍♀️", "Playful! ✨", "Childish! 🧸"
  ];

  const handleHover = () => {
    const synth = getSynth();
    synth.playFunnyBoing();
  };

  const currentImages = allImages.slice(0, visibleCount);

  return (
    <section className="min-h-screen py-24 px-6 md:px-12 bg-zinc-950 flex flex-col justify-center relative overflow-hidden border-b border-zinc-900">
      {/* Halftone CSS backdrop overlay */}
      <div 
        className="absolute inset-0 opacity-[0.015] pointer-events-none" 
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,1) 15%, transparent 16%)',
          backgroundSize: '16px 16px'
        }}
      />
      <div className="absolute top-1/3 right-1/4 w-80 h-80 rounded-full bg-yellow-500/5 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full z-10 flex flex-col gap-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-3 max-w-xl text-left">
            <span className="text-xs font-mono font-bold tracking-widest text-yellow-500 uppercase flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 fill-current" />
              SEASON 1: OUTTAKES // THE PLAYFUL SIDE
            </span>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-white font-sans">
              Playful & Adorable
            </h2>
            <p className="text-zinc-400 text-xs md:text-sm leading-relaxed font-light">
              You had this childish, playful spirit that could make the heaviest classroom feel light. Pulling hair just to annoy him, making funny faces when the lecturers weren't looking, and laughing at the smallest jokes.
            </p>
          </div>

          <div className="shrink-0 flex items-center gap-2">
            <span className="text-xs font-mono text-zinc-500 bg-zinc-900 border border-zinc-800 px-3 py-1.5 rounded-lg">
              MEMORIES IN BLOCK: {allImages.length}
            </span>
          </div>
        </div>

        {/* Comic Panel Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {currentImages.map((img: any, idx: number) => {
            const bubble = bubbleTexts[idx % bubbleTexts.length];
            // Rotate panel corners slightly like comic cells
            const tilt = (idx % 2 === 0 ? 1 : -1) * 1.5;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (idx % 3) * 0.1 }}
                whileHover={{ 
                  scale: 1.03, 
                  rotate: 0,
                  transition: { type: 'spring', stiffness: 260, damping: 12 }
                }}
                onMouseEnter={handleHover}
                onClick={() => setSelectedPhoto(img.path)}
                className="relative cursor-pointer bg-zinc-900 border-2 border-zinc-800 p-2 rounded-lg shadow-lg group select-none overflow-hidden"
                style={{ transform: `rotate(${tilt}deg)` }}
              >
                <div className="aspect-[4/3] w-full bg-black rounded overflow-hidden relative border border-zinc-850">
                  <img
                    src={img.path}
                    alt=""
                    className="w-full h-full object-cover filter brightness-[0.9] saturate-[0.85] contrast-[1.03] transition-all group-hover:scale-103"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-yellow-500/5 mix-blend-color opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                </div>

                {/* Pop Art Speech Bubble on Hover */}
                <div className="absolute top-4 right-4 z-20 opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-300 pointer-events-none">
                  <div className="bg-yellow-500 text-black font-black text-[10px] tracking-wide uppercase px-2.5 py-1 rounded shadow-lg border border-black relative">
                    {bubble}
                    <div className="absolute -bottom-1.5 right-3 w-3 h-3 bg-yellow-500 border-r border-b border-black transform rotate-45" />
                  </div>
                </div>

                {/* Corner Label */}
                <div className="absolute bottom-4 left-4 bg-zinc-950/90 text-zinc-400 font-mono text-[9px] tracking-wider px-2 py-0.5 rounded border border-zinc-800">
                  PANEL #{idx + 1}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Load More Button */}
        {visibleCount < allImages.length && (
          <div className="flex justify-center mt-6">
            <button
              onClick={() => setVisibleCount(prev => Math.min(prev + 9, allImages.length))}
              className="px-6 py-3 bg-zinc-900 hover:bg-zinc-850 text-zinc-300 font-bold border border-zinc-800 rounded-lg text-xs uppercase transition-all active:scale-95 cursor-pointer shadow-lg tracking-wider"
            >
              Reveal More Comic Strips (+9)
            </button>
          </div>
        )}

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 cursor-zoom-out"
          >
            <button 
              className="absolute top-4 right-4 p-2 bg-zinc-900 border border-zinc-850 rounded-full text-white cursor-pointer hover:bg-zinc-800"
              onClick={() => setSelectedPhoto(null)}
            >
              <X className="w-5 h-5" />
            </button>
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="relative max-w-4xl max-h-[85vh] bg-zinc-950 border border-zinc-900 p-2 rounded-lg"
            >
              <img
                src={selectedPhoto}
                alt=""
                className="max-w-full max-h-[80vh] object-contain rounded"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
