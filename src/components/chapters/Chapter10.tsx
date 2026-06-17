'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap } from 'lucide-react';
import { getSynth } from '@/utils/audioSynth';

interface Chapter10Props {
  videos: any[];
}

export default function Chapter10({ videos }: Chapter10Props) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [flash, setFlash] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Take the most energetic videos (we grab from root videos)
  const montageVids = videos && videos.length > 0 ? videos.slice(3, 9) : [
    { path: 'https://res.cloudinary.com/dyni5v6kd/video/upload/v1781720536/pallaflix/root/VID-20250203-WA0055.mp4' },
    { path: 'https://res.cloudinary.com/dyni5v6kd/video/upload/v1781720552/pallaflix/root/VID-20250208-WA0039.mp4' },
    { path: 'https://res.cloudinary.com/dyni5v6kd/video/upload/v1781720555/pallaflix/root/VID-20250222-WA0025.mp4' },
    { path: 'https://res.cloudinary.com/dyni5v6kd/video/upload/v1781720556/pallaflix/root/VID-20250222-WA0042.mp4' },
    { path: 'https://res.cloudinary.com/dyni5v6kd/video/upload/v1781720558/pallaflix/root/VID-20250306-WA0023.mp4' },
    { path: 'https://res.cloudinary.com/dyni5v6kd/video/upload/v1781720559/pallaflix/root/VID-20250306-WA0026.mp4' }
  ];

  const words = ["DANCE", "RUN", "LAUGH", "REPEAT", "NOW", "FOREVER"];

  useEffect(() => {
    getSynth().setChapterMood('capcut');
    
    return () => {
      stopMontage();
    };
  }, []);

  const startMontage = () => {
    if (isPlaying) return;
    setIsPlaying(true);
    
    // Beat sync timer loop: execute every 650ms
    intervalRef.current = setInterval(() => {
      // Trigger flash transition
      setFlash(true);
      setTimeout(() => setFlash(false), 80);

      // Play synth beat/pulse
      const synth = getSynth();
      if (Math.random() > 0.4) {
        synth.playBeat();
      } else {
        synth.playWhoosh();
      }

      // Next index
      setActiveIdx((prev) => (prev + 1) % montageVids.length);
    }, 650);
  };

  const stopMontage = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setIsPlaying(false);
  };

  return (
    <section className="bg-zinc-950 text-white min-h-[95vh] w-full py-24 px-6 md:px-12 relative overflow-hidden flex flex-col justify-center items-center border-t border-zinc-900">
      {/* Glitchy scanner backdrop lines */}
      <div className="absolute inset-0 bg-grid-white/[0.02] pointer-events-none" />

      <div className="max-w-4xl mx-auto z-10 relative flex flex-col items-center gap-12 w-full text-center">
        {/* Title */}
        <div className="flex flex-col gap-2">
          <span className="text-xs uppercase tracking-[0.3em] text-yellow-400 font-mono flex items-center justify-center gap-1">
            <Zap className="w-3.5 h-3.5 fill-current animate-bounce" />
            Chapter 10 // Velocity
          </span>
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter">CapCut Montage</h2>
          <p className="text-zinc-400 text-sm font-light max-w-sm mx-auto">
            Switching speeds. In sync with the rhythm. Press Play to trigger the beat.
          </p>
        </div>

        {/* Play control */}
        <button
          onClick={isPlaying ? stopMontage : startMontage}
          className={`px-8 py-3 rounded-full text-xs font-mono font-bold tracking-widest uppercase border transition-all cursor-pointer ${
            isPlaying 
              ? 'bg-red-500 text-black border-red-500 hover:bg-red-600' 
              : 'bg-white text-black border-white hover:bg-zinc-200'
          }`}
        >
          {isPlaying ? "PAUSE MONTAGE" : "START BEAT MONTAGE"}
        </button>

        {/* Video Screen container */}
        <div className="relative w-full max-w-2xl aspect-video bg-black border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl p-1.5">
          {/* Flash Transition Frame Overlay */}
          <div 
            className={`absolute inset-0 bg-white z-40 pointer-events-none transition-opacity duration-75 ${
              flash ? 'opacity-90' : 'opacity-0'
            }`} 
          />

          <div className="w-full h-full rounded-xl overflow-hidden bg-zinc-900 relative">
            {/* Display active video */}
            <div className="w-full h-full absolute inset-0">
              <video
                key={activeIdx}
                src={montageVids[activeIdx]?.path}
                className="w-full h-full object-cover transition-transform duration-300 scale-102"
                style={{
                  transform: isPlaying ? 'scale(1.15)' : 'scale(1)'
                }}
                controls={false}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
              />
            </div>

            {/* Dynamic Beat Sync Text Overlay */}
            {isPlaying && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-30">
                <AnimatePresence mode="wait">
                  <motion.h3
                    key={activeIdx}
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1.2, opacity: 1 }}
                    exit={{ scale: 1.4, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 220, damping: 12 }}
                    className="text-5xl md:text-8xl font-black italic tracking-tighter text-yellow-400 font-sans"
                    style={{
                      textShadow: '4px 4px 0px #000, -2px -2px 0px #000, 2px -2px 0px #000, -2px 2px 0px #000'
                    }}
                  >
                    {words[activeIdx % words.length]}
                  </motion.h3>
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
