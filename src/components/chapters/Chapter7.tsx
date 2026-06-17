'use client';

import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { getSynth } from '@/utils/audioSynth';

interface Chapter7Props {
  images: any[];
  videos: any[]; // Sentimental videos mixed in
}

export default function Chapter7({ images, videos }: Chapter7Props) {
  useEffect(() => {
    getSynth().setChapterMood('drama');
  }, []);

  // Use photos from 'me and her'
  const couplePics = images && images.length > 0 ? images.slice(0, 5) : [
    { path: 'https://res.cloudinary.com/dyni5v6kd/image/upload/v1781719798/pallaflix/me%20and%20her/IMG_1533.jpg' },
    { path: 'https://res.cloudinary.com/dyni5v6kd/image/upload/v1781719805/pallaflix/me%20and%20her/IMG_1534.jpg' },
    { path: 'https://res.cloudinary.com/dyni5v6kd/image/upload/v1781719821/pallaflix/me%20and%20her/IMG_1535.jpg' },
    { path: 'https://res.cloudinary.com/dyni5v6kd/image/upload/v1781719825/pallaflix/me%20and%20her/IMG_1536.jpg' },
    { path: 'assets/me and her/IMG_20250809_135916.jpg' }
  ];

  // Sentimental videos mixed in (we grab from root videos)
  const coupleVids = videos && videos.length > 0 ? videos.slice(0, 2) : [
    { path: 'https://res.cloudinary.com/dyni5v6kd/video/upload/v1781720531/pallaflix/root/VID-20241113-WA0163.mp4' },
    { path: 'https://res.cloudinary.com/dyni5v6kd/video/upload/v1781720533/pallaflix/root/VID-20241209-WA0013.mp4' }
  ];

  // Merge them into a timeline sequence
  const timelineItems = [
    { type: 'photo', data: couplePics[0], caption: "I still remember this day." },
    { type: 'video', data: coupleVids[0], caption: "The smiles we share..." },
    { type: 'photo', data: couplePics[1], caption: "One of my absolute favorite memories." },
    { type: 'photo', data: couplePics[2], caption: "This day still makes me smile, no matter what." },
    { type: 'video', data: coupleVids[1], caption: "...and the laughter in between." },
    { type: 'photo', data: couplePics[3], caption: "Some moments are etched in light." }
  ];

  return (
    <section className="bg-zinc-950 text-white min-h-screen w-full py-28 px-6 md:px-12 relative overflow-hidden border-t border-zinc-900">
      {/* Soft dark radial vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(80,40,40,0.08)_0%,rgba(0,0,0,0.95)_80%)] pointer-events-none" />

      <div className="max-w-4xl mx-auto z-10 relative flex flex-col items-center gap-20">
        {/* Title */}
        <div className="text-center flex flex-col gap-3 max-w-lg">
          <span className="text-xs uppercase tracking-[0.25em] text-rose-400 font-mono">Chapter 7 // Connection</span>
          <h2 className="text-3xl md:text-5xl font-light tracking-tight font-serif text-zinc-100">Us</h2>
          <p className="text-zinc-400 text-sm font-light mt-1">
            The stories we write together. Not just pictures, but chapters of our shared lives.
          </p>
        </div>

        {/* Timeline Path */}
        <div className="relative w-full flex flex-col gap-24 items-stretch">
          {/* Vertical central bar */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-rose-500/30 via-zinc-800 to-transparent -translate-x-1/2" />

          {timelineItems.map((item, index) => {
            const isEven = index % 2 === 0;
            const alignClass = isEven ? 'md:flex-row-reverse' : 'md:flex-row';
            
            return (
              <div 
                key={index}
                className={`flex flex-col md:flex-row items-center w-full relative gap-8 md:gap-16 ${alignClass}`}
              >
                {/* Timeline node marker */}
                <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-rose-500 border-2 border-black -translate-x-1/2 z-20 shadow-[0_0_8px_rgba(244,63,94,0.6)]" />

                {/* Media Container */}
                <motion.div 
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 1 }}
                  className="w-full md:w-[45%] flex justify-center pl-8 md:pl-0"
                >
                  <div className="glass-panel p-2 rounded-xl border border-zinc-850 shadow-2xl max-w-sm w-full group overflow-hidden">
                    <div className="aspect-[4/3] rounded-lg overflow-hidden bg-zinc-950 relative">
                      {item.type === 'photo' ? (
                        <img 
                          src={item.data?.path} 
                          alt="Couple memory" 
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
                          loading="lazy"
                        />
                      ) : (
                        <video 
                          src={item.data?.path} 
                          className="w-full h-full object-cover"
                          controls={false}
                          autoPlay
                          loop
                          muted
                          playsInline
                          preload="metadata"
                        />
                      )}
                    </div>
                  </div>
                </motion.div>

                {/* Caption / Label Container */}
                <motion.div 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: 0.2 }}
                  className="w-full md:w-[45%] pl-8 md:pl-0 flex flex-col justify-center md:items-start"
                >
                  <p className="font-serif italic text-zinc-300 text-lg md:text-xl font-light text-center md:text-left leading-relaxed">
                    &ldquo;{item.caption}&rdquo;
                  </p>
                  <span className="text-[10px] font-mono tracking-widest text-zinc-600 mt-2 block uppercase text-center md:text-left">
                    MEM_REF_00{index + 1}
                  </span>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
