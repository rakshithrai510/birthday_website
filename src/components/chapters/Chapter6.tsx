'use client';

import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { getSynth } from '@/utils/audioSynth';

interface Chapter6Props {
  images: any[];
}

export default function Chapter6({ images }: Chapter6Props) {
  useEffect(() => {
    getSynth().setChapterMood('funny');
  }, []);

  const handleMemeClick = () => {
    getSynth().playFunnyBoing();
  };

  // Fallbacks in case manifest is empty
  const funnyPics = images && images.length > 0 ? images.slice(0, 8) : [
    { path: 'https://res.cloudinary.com/dyni5v6kd/image/upload/v1781717814/pallaflix/her%20funny/IMG-20240509-WA0022.jpg' },
    { path: 'https://res.cloudinary.com/dyni5v6kd/image/upload/v1781717815/pallaflix/her%20funny/IMG-20240619-WA0001.jpg' },
    { path: 'https://res.cloudinary.com/dyni5v6kd/image/upload/v1781717818/pallaflix/her%20funny/IMG-20240629-WA0068.jpg' },
    { path: 'https://res.cloudinary.com/dyni5v6kd/image/upload/v1781717817/pallaflix/her%20funny/IMG-20240629-WA0067.jpg' },
    { path: 'https://res.cloudinary.com/dyni5v6kd/image/upload/v1781717819/pallaflix/her%20funny/IMG-20250117-WA0026.jpg' },
    { path: 'https://res.cloudinary.com/dyni5v6kd/image/upload/v1781717820/pallaflix/her%20funny/IMG-20250130-WA0004.jpg' },
    { path: 'https://res.cloudinary.com/dyni5v6kd/image/upload/v1781717822/pallaflix/her%20funny/IMG-20250208-WA0037.jpg' },
    { path: 'https://res.cloudinary.com/dyni5v6kd/image/upload/v1781717823/pallaflix/her%20funny/IMG-20250212-WA0016.jpg' }
  ];

  const speechBubbles = [
    "Wait... delete this!! 💀",
    "Meme material right here.",
    "Mood: 100% pure drama.",
    "Error 404: Seriousness not found.",
    "She has absolutely no chill.",
    "Who approved this photo? 😂",
    "Certified goofy goober.",
    "Selfie game: questionable."
  ];

  return (
    <section className="bg-yellow-400 text-black min-h-screen w-full py-24 px-6 md:px-12 relative overflow-hidden border-y-[6px] border-black selection:bg-black selection:text-yellow-400">
      {/* Halftone / Comic dots overlay */}
      <div 
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(black 15%, transparent 16%)',
          backgroundSize: '16px 16px'
        }}
      />

      <div className="max-w-6xl mx-auto z-10 relative flex flex-col gap-16">
        {/* Title Block */}
        <div className="bg-white border-[4px] border-black p-6 rounded-lg rotate-[-1deg] shadow-[6px_6px_0px_#000000] max-w-lg self-start">
          <span className="text-xs uppercase tracking-widest font-mono font-bold block mb-1">Chapter 6 // Comedy Hour</span>
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight">The Funny Side</h2>
          <p className="text-xs font-mono font-medium mt-2 text-zinc-700">
            WARNING: Unfiltered, uncurated, chaotic files ahead. Tap images for sound.
          </p>
        </div>

        {/* Comic Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {funnyPics.map((img, index) => {
            const bubbleText = speechBubbles[index % speechBubbles.length];
            // Stagger rotations for the comic scrapbook layout
            const rotate = (index % 3 === 0) ? -2.5 : (index % 3 === 1) ? 2 : -1.5;
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.85, rotate: rotate * 2 }}
                whileInView={{ opacity: 1, scale: 1, rotate: rotate }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ 
                  type: "spring",
                  stiffness: 140,
                  damping: 10,
                  delay: (index % 4) * 0.15 
                }}
                onClick={handleMemeClick}
                className="bg-white border-[3px] border-black p-3 pb-6 rounded-sm shadow-[6px_6px_0px_#000000] cursor-pointer relative group transition-transform active:scale-95"
              >
                {/* Comic Speech Bubble Pop-up on hover */}
                <div className="absolute -top-12 left-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <div className="comic-bubble text-[11px] font-bold whitespace-nowrap font-mono">
                    {bubbleText}
                  </div>
                </div>

                {/* Photo Frame */}
                <div className="aspect-square bg-zinc-100 border-[2px] border-black overflow-hidden relative">
                  <img
                    src={img.path}
                    alt="Funny memory"
                    className="w-full h-full object-cover grayscale transition-all duration-300 group-hover:grayscale-0 group-hover:scale-105"
                    loading="lazy"
                  />
                  {/* Comic Red Border flashing filter */}
                  <div className="absolute inset-0 bg-red-500/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none mix-blend-color-burn" />
                </div>

                {/* Goofy Caption */}
                <div className="mt-3 text-center border-t-2 border-black pt-2">
                  <span className="font-mono text-xs font-black uppercase text-zinc-800">
                    CHAOS_LVL_{90 - index * 7}%
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
