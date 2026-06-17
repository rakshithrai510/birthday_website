'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getSynth } from '@/utils/audioSynth';
import { X, ChevronLeft, ChevronRight, Sparkles, Heart } from 'lucide-react';

interface FriendsClotheslineProps {
  manifest: any;
}

export default function FriendsClothesline({ manifest }: FriendsClotheslineProps) {
  const images = manifest?.['our gang']?.images || [];
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  // Divide the 36 images into 3 ropes for a beautiful staggered clothesline look
  const rope1 = images.slice(0, 12);
  const rope2 = images.slice(12, 24);
  const rope3 = images.slice(24, 36);

  const handlePhotoClick = (globalIdx: number) => {
    setSelectedIdx(globalIdx);
    const synth = getSynth();
    synth.playUnlock();
  };

  const handleHover = () => {
    const synth = getSynth();
    synth.playNote(392, 0.15, 'sine'); // Soft G note for feedback
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIdx !== null && selectedIdx > 0) {
      setSelectedIdx(selectedIdx - 1);
      getSynth().playClick();
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIdx !== null && selectedIdx < images.length - 1) {
      setSelectedIdx(selectedIdx + 1);
      getSynth().playClick();
    }
  };

  const renderRopePhotos = (ropeImages: any[], startIndex: number, tiltDirection: number) => {
    return ropeImages.map((img, index) => {
      const globalIdx = startIndex + index;
      // Stagger rotation and sway values
      const rotateDeg = tiltDirection * (2.5 + (index % 3) * 1.5);
      const animationDelay = `${(index % 4) * 0.4}s`;

      return (
        <motion.div
          key={img.path}
          className="inline-block relative shrink-0 mx-5 my-8 cursor-pointer select-none"
          whileHover={{ scale: 1.06, rotate: 0, zIndex: 10 }}
          onMouseEnter={handleHover}
          onClick={() => handlePhotoClick(globalIdx)}
          style={{
            transform: `rotate(${rotateDeg}deg)`,
          }}
        >
          {/* Wooden Clothespin / Clip Mockup */}
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-3 h-7 bg-amber-800/85 border border-amber-950 rounded-sm shadow-md z-20 flex flex-col justify-between p-0.5 pointer-events-none">
            <div className="w-1.5 h-1.5 rounded-full bg-zinc-650/40 mx-auto" />
            <div className="w-2 h-0.5 bg-zinc-400 mx-auto" />
          </div>

          {/* Photo Frame (Polaroid border style) */}
          <div className="bg-zinc-900 border border-zinc-800 p-2.5 pb-6 rounded shadow-lg w-28 md:w-36 flex flex-col gap-2 relative">
            <div className="w-full aspect-square overflow-hidden bg-black rounded border border-zinc-850">
              <img
                src={img.path}
                alt="Friendship memory"
                className="w-full h-full object-cover filter saturate-[0.85] contrast-[1.02] brightness-[0.9]"
                loading="lazy"
              />
            </div>
            <span className="text-[7.5px] font-mono text-zinc-500 font-bold uppercase tracking-wider text-center">
              MEM BLOCK #{globalIdx + 1}
            </span>
          </div>

          {/* CSS Sway animation tag */}
          <style jsx>{`
            div {
              animation: sway 5s ease-in-out infinite alternate;
              animation-delay: ${animationDelay};
            }
            @keyframes sway {
              0% { transform: rotate(${rotateDeg - 1}deg) translateY(0px); }
              100% { transform: rotate(${rotateDeg + 1.5}deg) translateY(2px); }
            }
          `}</style>
        </motion.div>
      );
    });
  };

  return (
    <section className="py-24 px-6 md:px-12 bg-zinc-950 border-b border-zinc-900 relative overflow-hidden font-sans">
      {/* Background soft ambient gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(168,85,247,0.02),transparent_55%)] pointer-events-none" />
      <div className="absolute -left-20 bottom-10 w-96 h-96 rounded-full bg-purple-900/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full z-10 flex flex-col gap-8">
        
        {/* Section Header */}
        <div className="flex flex-col gap-2.5 max-w-xl text-left pl-1">
          <span className="text-xs font-mono font-bold tracking-widest text-purple-500 uppercase flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 fill-current" />
            THE MEMORY HANGER // OUR GANG
          </span>
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-white">
            Hanging by a String
          </h2>
          <p className="text-zinc-400 text-xs md:text-sm leading-relaxed font-light">
            A rustic gallery of our shared friends, Bhooshan, Nithesh, Vikyath, Sanjana, Prathiksha, Shravyashree, and the entire circle. Hanging gently on clotheslines as a keepsake of the fests, outings, and laughter.
          </p>
        </div>

        {/* Clotheslines Container (Wood Board Background look) */}
        <div className="w-full bg-zinc-950/45 border border-zinc-900/80 rounded-2xl p-6 md:p-8 flex flex-col gap-12 relative overflow-hidden shadow-2xl">
          
          {/* Wood poles on left and right borders */}
          <div className="absolute left-0 top-0 bottom-0 w-2.5 bg-gradient-to-r from-amber-950/70 to-zinc-950 border-r border-amber-900/10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-2.5 bg-gradient-to-l from-amber-950/70 to-zinc-950 border-l border-amber-900/10 pointer-events-none" />

          {/* LINE 1 */}
          <div className="relative w-full flex items-center">
            {/* The Rope Line */}
            <div className="absolute left-2.5 right-2.5 h-[1.5px] bg-gradient-to-r from-zinc-700/25 via-amber-800/20 to-zinc-700/25 top-1/2 -translate-y-1/2 z-0" />
            <div className="w-full overflow-x-auto py-2 scrollbar-none relative z-10 flex items-center gap-2" style={{ scrollbarWidth: 'none' }}>
              {renderRopePhotos(rope1, 0, 1)}
            </div>
          </div>

          {/* LINE 2 */}
          <div className="relative w-full flex items-center">
            {/* The Rope Line */}
            <div className="absolute left-2.5 right-2.5 h-[1.5px] bg-gradient-to-r from-zinc-700/25 via-amber-800/20 to-zinc-700/25 top-1/2 -translate-y-1/2 z-0" />
            <div className="w-full overflow-x-auto py-2 scrollbar-none relative z-10 flex items-center gap-2" style={{ scrollbarWidth: 'none' }}>
              {renderRopePhotos(rope2, 12, -1)}
            </div>
          </div>

          {/* LINE 3 */}
          <div className="relative w-full flex items-center">
            {/* The Rope Line */}
            <div className="absolute left-2.5 right-2.5 h-[1.5px] bg-gradient-to-r from-zinc-700/25 via-amber-800/20 to-zinc-700/25 top-1/2 -translate-y-1/2 z-0" />
            <div className="w-full overflow-x-auto py-2 scrollbar-none relative z-10 flex items-center gap-2" style={{ scrollbarWidth: 'none' }}>
              {renderRopePhotos(rope3, 24, 1)}
            </div>
          </div>

        </div>

      </div>

      {/* Lightbox Modal Overlay */}
      <AnimatePresence>
        {selectedIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIdx(null)}
            className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center p-4 cursor-zoom-out select-none"
          >
            {/* Top Bar info */}
            <div className="absolute top-4 left-6 right-6 flex items-center justify-between text-zinc-400 font-mono text-[10px] tracking-widest z-50">
              <span className="flex items-center gap-1.5">
                <Heart className="w-3.5 h-3.5 text-purple-500 fill-purple-500/20 animate-pulse" />
                OUR GANG ARCHIVE // CELL #{selectedIdx + 1}
              </span>
              <button
                onClick={() => setSelectedIdx(null)}
                className="p-2 bg-zinc-900 border border-zinc-850 hover:bg-zinc-800 text-white rounded-full transition-all cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            {/* Slider frame */}
            <div className="relative max-w-3xl w-full flex items-center justify-center">
              {/* Left arrow */}
              <button
                onClick={handlePrev}
                disabled={selectedIdx === 0}
                className="absolute left-2 md:-left-16 z-20 p-2.5 bg-zinc-900/80 border border-zinc-800 hover:bg-zinc-800 disabled:opacity-35 disabled:cursor-not-allowed rounded-full text-white cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Central image display */}
              <motion.div
                key={selectedIdx}
                initial={{ scale: 0.96, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.96, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="relative max-h-[80vh] p-2 bg-zinc-950 border border-zinc-900 rounded-xl overflow-hidden shadow-2xl flex items-center justify-center"
              >
                <img
                  src={images[selectedIdx]?.path}
                  alt="Hanging polaroid photo zoom"
                  className="max-w-full max-h-[75vh] object-contain rounded-lg shadow-inner"
                />
              </motion.div>

              {/* Right arrow */}
              <button
                onClick={handleNext}
                disabled={selectedIdx === images.length - 1}
                className="absolute right-2 md:-right-16 z-20 p-2.5 bg-zinc-900/80 border border-zinc-800 hover:bg-zinc-800 disabled:opacity-35 disabled:cursor-not-allowed rounded-full text-white cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Page Count */}
            <div className="absolute bottom-6 font-mono text-[9px] text-zinc-500 font-bold uppercase tracking-widest">
              Image {selectedIdx + 1} of {images.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
