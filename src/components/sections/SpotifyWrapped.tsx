'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getSynth } from '@/utils/audioSynth';
import { Music, Play, RotateCcw, Volume2, Sparkles, ChevronRight } from 'lucide-react';

export default function SpotifyWrapped() {
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = [
    {
      title: "Our Story In Beats",
      subtitle: "SPOTIFY WRAPPED // FRIENDSHIP RHYTHM",
      metric: "2024 - 2026",
      desc: "If our friendship was a playlist, it would be filled with fests, late-night arguments, and silent confessions. Let's look at the stats.",
      bg: "from-green-600 via-emerald-950 to-black",
      textColor: "text-green-400"
    },
    {
      title: "The Midnight Routine",
      subtitle: "MOST ACTIVE HOUR",
      metric: "4:00 AM",
      desc: "Our chat streams spilled past midnight, running into 2 AM, and sometimes 4 AM. Discussing movies, past breakups, and random future plans.",
      bg: "from-purple-600 via-violet-950 to-black",
      textColor: "text-purple-300"
    },
    {
      title: "Rivalry of Benches",
      subtitle: "TOP ACADEMIC GENRE",
      metric: "MCA-B Benchmates",
      desc: "fighting over exam scores, hair-pulling, and teasing each other about studying. Your victories were my favorite victories.",
      bg: "from-blue-600 via-indigo-950 to-black",
      textColor: "text-blue-300"
    },
    {
      title: "Our True Relationship Genre",
      subtitle: "FINAL STATISTICS",
      metric: "Best Friends & Unspoken Beats",
      desc: "No matter the distance, every notification from you still makes me smile. You are the most beautiful chapter of my college years.",
      bg: "from-red-650 via-red-950 to-black",
      textColor: "text-red-400"
    }
  ];

  const handleNext = () => {
    const nextIdx = (activeSlide + 1) % slides.length;
    setActiveSlide(nextIdx);

    // Play a synth chime sequence
    const synth = getSynth();
    const frequencies = [261.63, 329.63, 392.00, 523.25]; // C major chord arpeggio
    synth.playNote(frequencies[nextIdx % frequencies.length], 0.6, 'sine');
  };

  const handleReset = () => {
    setActiveSlide(0);
    const synth = getSynth();
    synth.playCelebrationChimes();
  };

  const slide = slides[activeSlide];

  return (
    <section className="min-h-screen py-24 px-6 md:px-12 bg-black flex flex-col justify-center items-center relative overflow-hidden border-b border-zinc-900">

      {/* Background ambient light based on active slide color */}
      <div className="absolute inset-0 bg-grid opacity-[0.02] pointer-events-none" />

      <div className="max-w-4xl w-full z-10 flex flex-col gap-6">

        {/* Section Title */}
        <div className="flex flex-col items-center text-center gap-2 mb-6">
          <span className="text-xs font-mono font-bold tracking-widest text-green-500 uppercase flex items-center gap-1.5 bg-green-950/40 px-3 py-1 rounded-full border border-green-500/10">
            <Music className="w-3.5 h-3.5 text-green-500 fill-green-500/10" />
            Spotify Wrapped Mode
          </span>
          <h2 className="text-2xl md:text-4xl font-black uppercase text-white tracking-tighter">
            Our Friendship Wrapped
          </h2>
        </div>

        {/* Wrapped Player Card */}
        <div className="relative w-full aspect-video md:max-w-3xl mx-auto rounded-3xl overflow-hidden shadow-2xl border border-zinc-900">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide}
              initial={{ opacity: 0, x: 80 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -80 }}
              transition={{ duration: 0.65, ease: "easeInOut" }}
              className={`absolute inset-0 bg-gradient-to-br ${slide.bg} p-8 md:p-12 flex flex-col justify-between`}
            >
              {/* Header */}
              <div className="flex items-center justify-between text-[10px] font-mono tracking-widest text-zinc-350 select-none">
                <span>{slide.subtitle}</span>
                <span>SLIDE {activeSlide + 1} / {slides.length}</span>
              </div>

              {/* Center Content */}
              <div className="flex flex-col gap-2.5 items-start justify-center flex-1 max-w-xl">
                <span className={`text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none ${slide.textColor} font-sans`}>
                  {slide.metric}
                </span>
                <h3 className="text-xl md:text-3xl font-black uppercase tracking-tight text-white font-sans mt-2">
                  {slide.title}
                </h3>
                <p className="text-zinc-300 text-xs md:text-sm leading-relaxed font-light whitespace-pre-line font-sans mt-2">
                  {slide.desc}
                </p>
              </div>

              {/* Bottom controller inside card */}
              <div className="flex items-center justify-between pt-4 border-t border-white/5 select-none">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
                  <span className="text-[10px] font-mono text-zinc-400">AUDIO ENGINE CONNECTED</span>
                </div>

                {activeSlide < slides.length - 1 ? (
                  <button
                    onClick={handleNext}
                    className="px-5 py-2 bg-white text-black font-bold rounded-full text-xs uppercase transition-all hover:scale-105 active:scale-95 flex items-center gap-1 cursor-pointer"
                  >
                    Next <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    onClick={handleReset}
                    className="px-5 py-2 bg-green-500 hover:bg-green-650 text-black font-bold rounded-full text-xs uppercase transition-all hover:scale-105 active:scale-95 flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" /> Replay Stats
                  </button>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
