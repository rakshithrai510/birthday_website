'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getSynth } from '@/utils/audioSynth';

interface Chapter9Props {
  images: any[];
  videos: any[];
}

export default function Chapter9({ images, videos }: Chapter9Props) {
  const [subIdx, setSubIdx] = useState(0);

  const subtitles = [
    "(I think, in some way, I've always liked you.)",
    "(Even on the rainiest days, you brought the sunshine.)",
    "(Every ordinary moment became a scene from a movie.)",
    "(I promise to keep making these memories with you.)"
  ];

  useEffect(() => {
    getSynth().setChapterMood('reveal');
    getSynth().playKDramaTheme();

    // Loop through subtitles slowly
    const interval = setInterval(() => {
      setSubIdx((prev) => (prev + 1) % subtitles.length);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  // Filter couples pics / romance pics
  const romancePics = images && images.length > 0 ? images.slice(0, 3) : [
    { path: 'assets/me and her/IMG_20250809_135945.jpg' },
    { path: 'https://res.cloudinary.com/dyni5v6kd/image/upload/v1781719853/pallaflix/me%20and%20her/IMG_20250809_193715.jpg' },
    { path: 'assets/me and her/IMG_20250814_173620.jpg' }
  ];

  const romanceVid = videos && videos.length > 0 ? videos[0] : { path: 'https://res.cloudinary.com/dyni5v6kd/video/upload/v1781720531/pallaflix/root/VID-20241113-WA0163.mp4' };

  // Create an array for cherry blossom petals falling
  const petals = Array.from({ length: 18 });

  return (
    <section className="bg-rose-950/20 text-white min-h-screen w-full py-28 px-6 md:px-12 relative overflow-hidden border-y border-zinc-900 flex flex-col justify-center">
      {/* 1. Falling Cherry Blossms (Sakura) */}
      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
        {petals.map((_, i) => {
          const left = (i * 7.5) % 95;
          const delay = i * 0.7;
          const duration = 6 + (i % 4) * 2.5;
          const scale = 0.5 + (i % 3) * 0.25;
          
          return (
            <div
              key={`petal-${i}`}
              className="sakura-petal animate-sakura"
              style={{
                left: `${left}%`,
                animationDelay: `${delay}s`,
                animationDuration: `${duration}s`,
                width: `${scale * 12}px`,
                height: `${scale * 12}px`,
              }}
            />
          );
        })}
      </div>

      {/* 2. Rain Overlay Effect */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none z-10"
        style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'80\' height=\'400\' viewBox=\'0 0 80 400\'%3E%3Cpath d=\'M0,0 L1,20 M20,40 L21,60 M40,80 L41,100 M60,120 L61,140 M10,180 L11,200 M30,220 L31,240 M50,260 L51,280 M70,300 L71,320\' stroke=\'%23ffffff\' stroke-width=\'1\' fill=\'none\'/%3E%3C/svg%3E")',
          animation: 'rain-anim 0.8s linear infinite'
        }}
      />

      {/* 3. Soft pink bloom vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,182,193,0.12)_0%,rgba(0,0,0,0.85)_80%)] pointer-events-none" />

      <div className="max-w-5xl mx-auto z-10 relative flex flex-col items-center gap-16 w-full">
        {/* Title */}
        <div className="text-center flex flex-col gap-2">
          <span className="text-xs uppercase tracking-[0.25em] text-rose-400 font-mono">Chapter 9 // Cinematic Mood</span>
          <h2 className="text-3xl md:text-5xl font-light font-serif text-rose-100">K-Drama Sequence</h2>
        </div>

        {/* Cinematic Main Screen (The Video / Photo Spread) */}
        <div className="w-full flex flex-col md:flex-row gap-10 items-stretch max-w-4xl">
          {/* Main slow-motion video player with heavy glow */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5 }}
            className="flex-1 rounded-2xl overflow-hidden glass-panel p-2 shadow-[0_0_40px_rgba(255,163,177,0.15)] border border-rose-500/20 relative"
          >
            <div className="w-full aspect-video rounded-xl overflow-hidden bg-black relative">
              <video
                src={romanceVid.path}
                className="w-full h-full object-cover filter saturate-[0.8] sepia-[0.15] hue-rotate-[340deg] scale-102"
                controls={false}
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
              />
              {/* Romantic color gradient wash */}
              <div className="absolute inset-0 bg-rose-500/10 mix-blend-color" />
            </div>
          </motion.div>

          {/* Right column: overlapping portrait cards */}
          <div className="w-full md:w-[35%] flex flex-row md:flex-col gap-6 justify-center items-center">
            {romancePics.slice(0, 2).map((img, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: idx * 0.3 }}
                className="w-full max-w-[150px] md:max-w-none aspect-[3/4] rounded-xl overflow-hidden shadow-2xl border border-rose-500/10 p-1 bg-zinc-950"
              >
                <img
                  src={img.path}
                  alt="Romantic still"
                  className="w-full h-full object-cover filter saturate-[0.85] contrast-[1.02] brightness-[0.9] rounded-lg"
                  loading="lazy"
                />
              </motion.div>
            ))}
          </div>
        </div>

        {/* 4. Elegant Subtitle Bar */}
        <div className="w-full min-h-[60px] flex items-center justify-center text-center px-4 max-w-xl">
          <AnimatePresence mode="wait">
            <motion.p
              key={subIdx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.8 }}
              className="text-base md:text-xl font-serif text-rose-100 italic tracking-wide"
            >
              {subtitles[subIdx]}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
