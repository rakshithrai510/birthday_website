'use client';

import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { getSynth } from '@/utils/audioSynth';

interface Chapter4Props {
  images: any[];
}

export default function Chapter4({ images }: Chapter4Props) {
  useEffect(() => {
    getSynth().setChapterMood('vogue');
  }, []);

  // Filter out some portrait-like images or take first few
  const portraitPics = images && images.length > 0 ? images.slice(0, 3) : [
    { path: 'https://res.cloudinary.com/dyni5v6kd/image/upload/v1781718860/pallaflix/her%20single%20good%20pics/1000004901.jpg' },
    { path: 'https://res.cloudinary.com/dyni5v6kd/image/upload/v1781718864/pallaflix/her%20single%20good%20pics/1000327358.jpg' },
    { path: 'https://res.cloudinary.com/dyni5v6kd/image/upload/v1781718867/pallaflix/her%20single%20good%20pics/1749404360683.jpg' }
  ];

  return (
    <section className="min-h-screen w-full flex flex-col justify-center bg-black text-white relative py-24 px-6 md:px-16 overflow-hidden border-t border-zinc-900">
      {/* Background large numbers */}
      <div className="absolute top-10 right-10 text-[20vw] font-black text-zinc-950 select-none leading-none z-0">
        VOGUE
      </div>

      <div className="max-w-6xl w-full mx-auto z-10 flex flex-col gap-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-zinc-800 pb-8">
          <div className="flex flex-col gap-2">
            <span className="text-xs uppercase tracking-[0.2em] text-zinc-500 font-mono">Chapter 04 // Portfolio</span>
            <h2 className="text-4xl md:text-5xl font-light tracking-tight font-serif">Growing Up</h2>
          </div>
          <p className="text-zinc-400 text-xs md:text-sm max-w-xs font-light mt-4 md:mt-0 tracking-wide">
            A portrait of elegance and character. Defining your own style, step by step.
          </p>
        </div>

        {/* Magazine-style Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-stretch">
          {portraitPics.map((img, index) => {
            const alignment = index === 0 ? 'justify-start' : index === 1 ? 'justify-center md:pt-16' : 'justify-end md:pt-32';
            const title = index === 0 ? "Elegance" : index === 1 ? "Poise" : "Strength";
            const number = `0${index + 1}`;
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 1.2, delay: index * 0.25, ease: [0.16, 1, 0.3, 1] }}
                className={`flex flex-col ${alignment} gap-6 group`}
              >
                {/* Photo frame with relative offsets */}
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-zinc-900 border border-zinc-800 shadow-xl">
                  {/* Subtle hover zoom */}
                  <motion.img
                    src={img.path}
                    alt="Portrait"
                    whileHover={{ scale: 1.04 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="w-full h-full object-cover filter contrast-[1.02] brightness-[0.98]"
                    loading="lazy"
                  />
                  {/* Number Overlay */}
                  <div className="absolute top-4 left-4 text-xs font-mono font-bold px-2 py-1 bg-black/60 backdrop-blur-sm border border-zinc-800 text-zinc-300">
                    {number}
                  </div>
                </div>

                {/* Sub-label in serif typography */}
                <div className="flex items-center justify-between px-1">
                  <h3 className="text-lg font-serif italic text-zinc-300 group-hover:text-white transition-colors">
                    {title}
                  </h3>
                  <span className="w-12 h-[1px] bg-zinc-700 group-hover:w-20 transition-all duration-500" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
