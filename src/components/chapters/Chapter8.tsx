'use client';

import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { getSynth } from '@/utils/audioSynth';

interface Chapter8Props {
  images: any[];
}

export default function Chapter8({ images }: Chapter8Props) {
  const constraintsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    getSynth().setChapterMood('funny');
  }, []);

  const handleDragStart = () => {
    getSynth().playClick();
  };

  // Fallback images in case manifest is empty
  const gangPics = images && images.length > 0 ? images.slice(0, 7) : [
    { path: 'assets/our gang/IMG-20240509-WA0027.jpg' },
    { path: 'https://res.cloudinary.com/dyni5v6kd/image/upload/v1781720122/pallaflix/our%20gang/IMG-20240509-WA0041.jpg' },
    { path: 'https://res.cloudinary.com/dyni5v6kd/image/upload/v1781720126/pallaflix/our%20gang/IMG-20240509-WA0045.jpg' },
    { path: 'assets/our gang/IMG-20240509-WA0049.jpg' },
    { path: 'https://res.cloudinary.com/dyni5v6kd/image/upload/v1781720199/pallaflix/our%20gang/IMG-20241216-WA0115.jpg' },
    { path: 'https://res.cloudinary.com/dyni5v6kd/image/upload/v1781720204/pallaflix/our%20gang/IMG-20241216-WA0162.jpg' },
    { path: 'https://res.cloudinary.com/dyni5v6kd/image/upload/v1781720220/pallaflix/our%20gang/IMG-20241221-WA0020.jpg' }
  ];

  // Sticky notes comments
  const stickies = [
    { text: "Who took this?! 😭", color: "bg-yellow-100 text-zinc-900", left: "10%", top: "15%" },
    { text: "Core memories only! ✨", color: "bg-pink-100 text-zinc-900", left: "70%", top: "60%" },
    { text: "The chaotic gang 🤘", color: "bg-blue-100 text-zinc-900", left: "45%", top: "8%" }
  ];

  return (
    <section className="bg-zinc-950 text-white min-h-[90vh] w-full py-24 px-6 md:px-12 relative overflow-hidden border-t border-zinc-900">
      {/* Grid texture for corkboard/scrapbook feel */}
      <div 
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}
      />

      <div className="max-w-6xl mx-auto z-10 relative flex flex-col gap-10 h-full">
        {/* Title */}
        <div className="flex flex-col gap-2 max-w-lg">
          <span className="text-xs uppercase tracking-[0.25em] text-amber-500 font-mono">Chapter 8 // Scrapbook</span>
          <h2 className="text-3xl md:text-5xl font-light font-serif">Friends & Chaos</h2>
          <p className="text-zinc-400 text-sm font-light leading-relaxed">
            The family we chose. Draggable Polaroids and messy notes. Try tossing them around!
          </p>
        </div>

        {/* Draggable Sandbox Area */}
        <div 
          ref={constraintsRef}
          className="relative w-full h-[550px] bg-zinc-900/20 border border-zinc-900/80 rounded-2xl overflow-hidden p-6 shadow-inner select-none cursor-grab active:cursor-grabbing"
        >
          {/* Draggable Sticky Notes */}
          {stickies.map((note, index) => (
            <motion.div
              key={`sticky-${index}`}
              drag
              dragMomentum={true}
              dragElastic={0.1}
              dragConstraints={constraintsRef}
              onDragStart={handleDragStart}
              className={`absolute p-4 w-40 rounded shadow-lg ${note.color} font-serif text-xs leading-relaxed z-30 transition-shadow active:shadow-2xl rotate-[3deg] border border-zinc-400/20`}
              style={{ left: note.left, top: note.top }}
            >
              {/* Tape Texture effect on top of sticky note */}
              <div className="absolute top-[-8px] left-1/2 -translate-x-1/2 w-12 h-4 bg-white/40 backdrop-blur-[1px] rotate-[-5deg] border border-white/10" />
              <p className="pt-2">{note.text}</p>
            </motion.div>
          ))}

          {/* Draggable Polaroids */}
          {gangPics.map((img, index) => {
            // Stagger initial offsets to scatter them nicely in the workspace
            const xOffset = (index * 80) % 350;
            const yOffset = (index * 50) % 200;
            const tilt = (index % 3 === 0) ? -6 : (index % 3 === 1) ? 5 : -2;
            const caption = index === 0 ? "That one trip..." : index === 1 ? "Too much laughter!" : "Our gang.";
            
            return (
              <motion.div
                key={`gang-${index}`}
                drag
                dragMomentum={true}
                dragElastic={0.15}
                dragConstraints={constraintsRef}
                onDragStart={handleDragStart}
                style={{ rotate: tilt }}
                className="absolute bg-zinc-100 text-zinc-950 p-2.5 pb-6 rounded shadow-xl max-w-[170px] w-full border border-zinc-200/50 flex flex-col gap-2 z-10 transition-shadow hover:z-40 active:z-50 active:shadow-2xl"
                // Disperse items in bounds
                animate={{
                  x: 30 + xOffset,
                  y: 50 + yOffset,
                }}
              >
                {/* Push Pin */}
                <div className="absolute top-1 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-red-600 border border-red-800 shadow-md flex items-center justify-center">
                  <div className="w-1 h-1 rounded-full bg-white/70" />
                </div>

                {/* Photo */}
                <div className="aspect-square w-full overflow-hidden bg-zinc-300 rounded-sm relative pointer-events-none mt-2">
                  <img
                    src={img.path}
                    alt="Gang memory"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>

                {/* Caption */}
                <div className="text-center mt-1 pointer-events-none">
                  <p className="font-serif italic text-[11px] text-zinc-800 tracking-wide">
                    {caption}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
