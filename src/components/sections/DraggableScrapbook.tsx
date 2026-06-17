'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { getSynth } from '@/utils/audioSynth';
import { GripHorizontal, RefreshCw, ZoomIn } from 'lucide-react';

interface DraggableScrapbookProps {
  manifest: any;
}

interface PhotoCard {
  id: number;
  path: string;
  x: number;
  y: number;
  rotate: number;
  scale: number;
  category: string;
}

export default function DraggableScrapbook({ manifest }: DraggableScrapbookProps) {
  const [photos, setPhotos] = useState<PhotoCard[]>([]);
  const [previewPhoto, setPreviewPhoto] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const meAndHer = manifest?.['me and her']?.images || [];

  // Generate initial random scattered positions
  const shuffleBoard = () => {
    if (meAndHer.length === 0) return;

    // Grab a subset of 16 photos so the screen isn't overwhelmed
    const combined = meAndHer.map((p: any) => ({ path: p.path, category: 'Me & You' }));

    const shuffled = combined.sort(() => 0.5 - Math.random()).slice(0, 16);

    const initialPhotos = shuffled.map((photo: any, index: number) => {
      // Scattered coordinates in percentages to be responsive
      const xPercent = 10 + (index * 23) % 75;
      const yPercent = 10 + (index * 17) % 65;
      const rotate = Math.random() * 40 - 20; // -20deg to 20deg
      const scale = 0.85 + Math.random() * 0.15; // random size deviation

      return {
        id: index,
        path: photo.path,
        x: xPercent,
        y: yPercent,
        rotate,
        scale,
        category: photo.category
      };
    });

    setPhotos(initialPhotos);
    const synth = getSynth();
    synth.playWhoosh();
  };

  useEffect(() => {
    shuffleBoard();
  }, [manifest]);

  const handleDragStart = () => {
    const synth = getSynth();
    synth.playClick();
  };

  return (
    <section className="py-20 px-6 md:px-12 bg-zinc-950 flex flex-col justify-center relative overflow-hidden border-b border-zinc-900">
      <div className="absolute -top-10 left-10 w-96 h-96 rounded-full bg-amber-500/5 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full z-10 flex flex-col gap-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-3 max-w-xl text-left">
            <span className="text-xs font-mono font-bold tracking-widest text-emerald-400 uppercase flex items-center gap-1.5">
              <GripHorizontal className="w-3.5 h-3.5" />
              SEASON 3: SCRAPBOOK // INTERACTIVE COLLAGE
            </span>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-white font-sans">
              Moments Scattered
            </h2>
            <p className="text-zinc-400 text-xs md:text-sm leading-relaxed font-light">
              A physical digital board where our college memories and outings lie. Click and drag the photos around to sort, tilt, and organize them. Double-click any photo to inspect closely.
            </p>
          </div>

          <button
            onClick={shuffleBoard}
            className="px-5 py-2.5 bg-zinc-900 hover:bg-zinc-850 text-zinc-300 font-bold border border-zinc-800 rounded-lg text-xs uppercase transition-all active:scale-95 cursor-pointer shadow-lg flex items-center gap-2 font-mono tracking-wider"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Reshuffle Scrapbook
          </button>
        </div>

        {/* Board Canvas */}
        <div 
          ref={containerRef}
          className="h-[600px] md:h-[680px] w-full bg-zinc-900/20 border border-zinc-900/60 rounded-2xl relative overflow-hidden shadow-2xl select-none"
        >
          {/* Background grid representation */}
          <div className="absolute inset-0 bg-grid opacity-[0.03] pointer-events-none" />

          {photos.map((photo) => (
            <motion.div
              key={photo.id}
              drag
              dragConstraints={containerRef}
              dragElastic={0.05}
              dragMomentum={false}
              onDragStart={handleDragStart}
              onDoubleClick={() => setPreviewPhoto(photo.path)}
              whileDrag={{ scale: 1.08, zIndex: 50, rotate: 0 }}
              initial={{ opacity: 0, x: `${photo.x}%`, y: `${photo.y}%`, rotate: photo.rotate }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="absolute cursor-grab active:cursor-grabbing bg-zinc-900 p-2.5 pb-7 rounded-sm shadow-2xl border border-zinc-850 w-28 md:w-36 select-none shrink-0"
              style={{
                left: 0,
                top: 0
              }}
            >
              <div className="w-full aspect-square overflow-hidden bg-black rounded border border-zinc-900 relative">
                <img
                  src={photo.path}
                  alt=""
                  className="w-full h-full object-cover pointer-events-none"
                  loading="lazy"
                />
                
                {/* Expand overlay icon */}
                <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 flex items-center justify-center transition-opacity">
                  <ZoomIn className="w-5 h-5 text-white" />
                </div>
              </div>

              {/* Tape style overlay on top-left of each photo */}
              <div className="absolute -top-3.5 -left-3.5 w-10 h-3.5 bg-zinc-400/25 border-y border-zinc-500/20 shadow-sm transform -rotate-[35deg] pointer-events-none" />

              <span className="text-[7.5px] font-mono tracking-widest text-zinc-500 uppercase mt-4 block text-center font-bold">
                {photo.category}
              </span>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Lightbox Overlay */}
      {previewPhoto && (
        <div 
          onClick={() => setPreviewPhoto(null)}
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 cursor-zoom-out animate-fade-in"
        >
          <div className="relative max-w-3xl max-h-[85vh] bg-zinc-950 border border-zinc-900 p-2 rounded-lg">
            <img
              src={previewPhoto}
              alt=""
              className="max-w-full max-h-[80vh] object-contain rounded"
            />
          </div>
        </div>
      )}
    </section>
  );
}
