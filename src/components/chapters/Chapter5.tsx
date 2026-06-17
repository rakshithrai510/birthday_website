'use client';

import React, { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { getSynth } from '@/utils/audioSynth';

interface Chapter5Props {
  images: any[];
}

export default function Chapter5({ images }: Chapter5Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    getSynth().setChapterMood('nostalgia');
  }, []);

  // Parallax hook
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 80]);

  // Fallbacks in case manifest is empty
  const singlePics = images && images.length > 0 ? images : [
    { path: 'https://res.cloudinary.com/dyni5v6kd/image/upload/v1781718879/pallaflix/her%20single%20good%20pics/IMG-20250208-WA0075.jpg' },
    { path: 'https://res.cloudinary.com/dyni5v6kd/image/upload/v1781718883/pallaflix/her%20single%20good%20pics/IMG-20250208-WA0079.jpg' },
    { path: 'https://res.cloudinary.com/dyni5v6kd/image/upload/v1781718885/pallaflix/her%20single%20good%20pics/IMG-20250215-WA0038.jpg' },
    { path: 'https://res.cloudinary.com/dyni5v6kd/image/upload/v1781718888/pallaflix/her%20single%20good%20pics/IMG-20250301-WA0020.jpg' },
    { path: 'https://res.cloudinary.com/dyni5v6kd/image/upload/v1781718893/pallaflix/her%20single%20good%20pics/IMG-20250301-WA0023.jpg' },
    { path: 'https://res.cloudinary.com/dyni5v6kd/image/upload/v1781718898/pallaflix/her%20single%20good%20pics/IMG-20250323-WA0211.jpg' },
    { path: 'https://res.cloudinary.com/dyni5v6kd/image/upload/v1781718900/pallaflix/her%20single%20good%20pics/IMG-20250323-WA0212.jpg' },
    { path: 'https://res.cloudinary.com/dyni5v6kd/image/upload/v1781718901/pallaflix/her%20single%20good%20pics/IMG-20250416-WA0011.jpg' }
  ];

  // Slice files for layout variations
  const heroPic = singlePics[0];
  const splitPic = singlePics[1];
  const glassPic1 = singlePics[2];
  const glassPic2 = singlePics[3];
  const carouselPics = singlePics.slice(4);

  const scrollCarousel = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const scrollAmount = direction === 'left' ? -320 : 320;
      carouselRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div ref={containerRef} className="bg-zinc-950 text-white min-h-screen w-full flex flex-col items-center">
      {/* 1. Cinematic Fullscreen Section */}
      <div className="relative w-full h-[85vh] overflow-hidden flex items-center justify-center border-b border-zinc-900">
        <div className="absolute inset-0 z-0">
          <img
            src={heroPic.path}
            alt="Cinematic moment"
            className="w-full h-full object-cover opacity-60 filter brightness-[0.7] contrast-[1.05]"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-black/50" />
        </div>
        
        <div className="max-w-4xl w-full z-10 px-6 text-center flex flex-col gap-4">
          <motion.span 
            initial={{ opacity: 0, letterSpacing: "0.1em" }}
            whileInView={{ opacity: 1, letterSpacing: "0.25em" }}
            transition={{ duration: 1 }}
            className="text-xs uppercase text-amber-500 font-mono tracking-widest"
          >
            Chapter 5 // Spotlight
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="text-4xl md:text-6xl font-serif tracking-tight font-light"
          >
            Beautiful Moments
          </motion.h2>
          <p className="text-zinc-300 text-xs md:text-sm font-light max-w-md mx-auto italic mt-2">
            &ldquo;There are moments in life that capture your breath, and stay written in the heart forever.&rdquo;
          </p>
        </div>
      </div>

      {/* 2. Split layout spread */}
      <div className="max-w-5xl w-full py-24 px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="aspect-[4/3] w-full overflow-hidden bg-zinc-900 border border-zinc-800 rounded-lg shadow-xl"
        >
          <img
            src={splitPic.path}
            alt="Split layout spread"
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
            loading="lazy"
          />
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="flex flex-col gap-6"
        >
          <span className="text-xs text-zinc-500 font-mono">01 // EDITORIAL</span>
          <h3 className="text-2xl font-serif italic text-amber-100">Simple details, quiet spaces.</h3>
          <p className="text-zinc-400 text-sm font-light leading-relaxed">
            Sometimes it is the quiet, unexpected snaps that hold the most beauty. The way light filters through, or a natural laugh caught off guard. Frame-worthy, in every sense of the word.
          </p>
        </motion.div>
      </div>

      {/* 3. Floating overlapping glass cards (Parallax) */}
      <div className="w-full bg-zinc-900/30 py-24 border-y border-zinc-900 overflow-hidden">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 relative">
          <div className="flex flex-col gap-8 justify-center z-10">
            <span className="text-xs text-zinc-500 font-mono">02 // LAYERED FLOW</span>
            <h3 className="text-3xl font-serif font-light text-zinc-200">Scattered Frames</h3>
            <p className="text-zinc-400 text-sm font-light leading-relaxed max-w-sm">
              Memories aren't linear. They float, overlap, and drift back in waves. We stack them like snapshots on a desk.
            </p>
          </div>

          <div className="relative h-[450px] flex items-center justify-center">
            {/* Background floating glass panel */}
            <motion.div 
              style={{ y: y1 }}
              className="absolute left-6 top-0 w-64 aspect-[3/4] rounded-2xl overflow-hidden glass-panel-light p-3 shadow-2xl z-0"
            >
              <div className="w-full h-full overflow-hidden rounded-xl bg-zinc-950">
                <img src={glassPic1.path} alt="" className="w-full h-full object-cover opacity-90" loading="lazy" />
              </div>
            </motion.div>

            {/* Foreground floating glass panel */}
            <motion.div 
              style={{ y: y2 }}
              className="absolute right-6 bottom-0 w-64 aspect-[3/4] rounded-2xl overflow-hidden glass-panel p-3 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.8)] z-10 border border-zinc-700/30"
            >
              <div className="w-full h-full overflow-hidden rounded-xl bg-zinc-950">
                <img src={glassPic2.path} alt="" className="w-full h-full object-cover" loading="lazy" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* 4. Sliding/Rotating Carousel */}
      <div className="max-w-6xl w-full py-24 px-6 flex flex-col gap-8">
        <div className="flex justify-between items-end border-b border-zinc-900 pb-4">
          <div className="flex flex-col gap-1">
            <span className="text-xs text-zinc-500 font-mono">03 // CHRONICLES</span>
            <h3 className="text-2xl font-serif font-light">The Gallery Carousel</h3>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => scrollCarousel('left')}
              className="p-2 border border-zinc-800 hover:border-zinc-500 rounded-full hover:bg-zinc-900 transition-all cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button 
              onClick={() => scrollCarousel('right')}
              className="p-2 border border-zinc-800 hover:border-zinc-500 rounded-full hover:bg-zinc-900 transition-all cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable list */}
        <div 
          ref={carouselRef}
          className="flex gap-6 overflow-x-auto scrollbar-none py-4 snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none' }}
        >
          {carouselPics.map((img, idx) => (
            <div 
              key={idx}
              className="min-w-[280px] md:min-w-[340px] aspect-[3/4] snap-start bg-zinc-900 rounded-xl overflow-hidden shadow-lg border border-zinc-800 relative group flex-shrink-0"
            >
              <img 
                src={img.path} 
                alt="Gallery item" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/20 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end p-4">
                <span className="text-xs font-mono text-zinc-400">SNAP_{100 + idx}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
