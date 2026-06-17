'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getSynth } from '@/utils/audioSynth';
import { Play, X, Heart, MessageCircle, Send, Volume2, VolumeX, Film, LayoutGrid } from 'lucide-react';

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

interface InstagramReelsProps {
  manifest: any;
}

export default function InstagramReels({ manifest }: InstagramReelsProps) {
  const [activeVideo, setActiveVideo] = useState<any | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [likedMap, setLikedMap] = useState<{ [key: string]: boolean }>({});
  const videoRefs = useRef<{ [key: string]: HTMLVideoElement | null }>({});

  const reels: any[] = manifest?.['her reels']?.videos || [];
  
  // Only include the reels from the her reels directory
  const allVideos = reels;

  const handleCardClick = (video: any) => {
    setActiveVideo(video);
    const synth = getSynth();
    synth.playUnlock();
  };

  const handleLikeToggle = (path: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikedMap(prev => {
      const nextVal = !prev[path];
      if (nextVal) {
        getSynth().playNote(523.25, 0.25, 'sine'); // Soft beep on like
      }
      return { ...prev, [path]: nextVal };
    });
  };

  const handleHover = () => {
    const synth = getSynth();
    synth.playClick();
  };

  return (
    <section className="py-24 px-6 md:px-12 bg-zinc-950 border-b border-zinc-900 relative overflow-hidden font-sans">
      {/* Background decoration */}
      <div className="absolute top-1/2 right-1/4 w-[450px] h-[450px] rounded-full bg-pink-900/5 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full z-10 flex flex-col lg:flex-row items-center gap-12 justify-center">
        
        {/* Left text column */}
        <div className="flex flex-col gap-4 text-left max-w-md shrink-0">
          <span className="text-xs font-mono font-bold tracking-widest text-pink-500 uppercase flex items-center gap-1.5 pl-0.5">
            <InstagramIcon className="w-3.5 h-3.5" />
            THE SMARTPHONE REELS GRID // PALLAGRAM
          </span>
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-white">
            Simultaneous Feeds
          </h2>
          <p className="text-zinc-400 text-xs md:text-sm leading-relaxed font-light">
            All your video diaries, clips, and fests compiled into a vertical social feed. Look at the smartphone screen: **every video plays simultaneously** inside a custom simulated smartphone frame. Tap any thumbnail to open the theater mode and play with sound.
          </p>
          <div className="flex items-center gap-3 mt-1.5 font-mono text-[10px] text-zinc-500 bg-zinc-900/60 border border-zinc-900 p-3.5 rounded-xl">
            <LayoutGrid className="w-4 h-4 text-pink-500" />
            <span>TOTAL CLIPS RUNNING: {allVideos.length} STREAMING FEEDS</span>
          </div>
        </div>

        {/* Right: Simulated Smartphone Frame Mockup */}
        <div className="relative w-[300px] h-[580px] md:w-[325px] md:h-[630px] bg-zinc-900 border-[8px] border-zinc-800 rounded-[42px] shadow-2xl flex-shrink-0 z-10 overflow-hidden ring-4 ring-zinc-950/90 flex flex-col">
          
          {/* Dynamic Island Notch */}
          <div className="absolute top-3.5 left-1/2 -translate-x-1/2 w-24 h-5 bg-black rounded-full z-30 flex items-center justify-center shadow-inner" />

          {/* Smartphone Screen Content */}
          <div className="w-full flex-1 flex flex-col bg-black relative overflow-hidden pt-10">
            {/* Phone header nav */}
            <div className="w-full px-4.5 py-2 border-b border-zinc-900 flex items-center justify-between text-white select-none">
              <span className="text-[10px] font-bold tracking-tight">palli.18</span>
              <Film className="w-3.5 h-3.5 text-pink-500" />
            </div>

            {/* Scrollable grid feed */}
            <div className="flex-1 overflow-y-auto p-2 grid grid-cols-2 gap-2 scrollbar-none" style={{ scrollbarWidth: 'none' }}>
              {allVideos.map((video, idx) => {
                const isLiked = likedMap[video.path];

                return (
                  <div
                    key={video.path}
                    onClick={() => handleCardClick(video)}
                    onMouseEnter={handleHover}
                    className="relative w-full h-[155px] md:h-[185px] bg-zinc-900 border border-zinc-850 hover:border-pink-500/30 rounded-lg overflow-hidden cursor-pointer select-none group shadow-md"
                  >
                    {/* Autoplayer Video (Muted, Loop, Play Simultaneously) */}
                    <video
                      ref={el => { videoRefs.current[video.path] = el; }}
                      src={video.path}
                      className="absolute inset-0 w-full h-full object-cover filter saturate-[0.85] brightness-[0.85] contrast-[1.03] z-0"
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="metadata"
                    />

                    {/* Like & Play Icons Overlays */}
                    <div className="absolute bottom-2 left-2 right-2 z-20 flex items-center justify-between pointer-events-none">
                      <button
                        onClick={(e) => handleLikeToggle(video.path, e)}
                        className="p-1 rounded-full bg-black/55 backdrop-blur-sm pointer-events-auto border border-white/5 active:scale-120 transition-all hover:bg-black/80 z-30"
                        title="Like Reel"
                      >
                        <Heart className={`w-3.5 h-3.5 ${isLiked ? 'text-red-500 fill-red-500' : 'text-zinc-350'}`} />
                      </button>
                      <div className="flex items-center justify-center p-1 rounded-full bg-zinc-950/80 border border-zinc-800 z-30">
                        <Play className="w-2.5 h-2.5 text-white fill-white ml-0.5" />
                      </div>
                    </div>

                    {/* Gradient shade */}
                    <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/60 to-transparent pointer-events-none z-10" />
                  </div>
                );
              })}
            </div>

            {/* Simulated Phone Home swipe bar */}
            <div className="w-full h-8 flex items-center justify-center select-none bg-black">
              <div className="w-28 h-1 bg-zinc-750 rounded-full" />
            </div>
          </div>

        </div>

      </div>

      {/* Fullscreen focused modal theater player */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center p-0 md:p-6"
          >
            <div className="relative w-full h-full md:max-w-2xl md:h-[90vh] bg-zinc-950 border-0 md:border border-zinc-900 rounded-none md:rounded-2xl overflow-hidden shadow-2xl flex flex-col">
              
              {/* Toolbar */}
              <div className="p-4 bg-zinc-950 border-b border-zinc-900 flex items-center justify-between z-10 font-sans">
                <span className="text-xs font-mono text-zinc-400 font-bold uppercase truncate max-w-[200px]">
                  REEL MODE // {activeVideo.name}
                </span>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    className="p-2 bg-zinc-900 border border-zinc-850 rounded-lg text-zinc-300 hover:bg-zinc-800 transition-colors cursor-pointer"
                  >
                    {isMuted ? <VolumeX className="w-4.5 h-4.5 text-red-500" /> : <Volume2 className="w-4.5 h-4.5 text-zinc-200" />}
                  </button>
                  <button
                    onClick={() => setActiveVideo(null)}
                    className="p-2 bg-zinc-900 border border-zinc-850 hover:bg-zinc-800 rounded-lg text-zinc-350 hover:text-white transition-all cursor-pointer"
                  >
                    <X className="w-4.5 h-4.5" />
                  </button>
                </div>
              </div>

              {/* Theater Video Body */}
              <div className="flex-1 bg-black flex items-center justify-center overflow-hidden">
                <video
                  src={activeVideo.path}
                  className="max-w-full max-h-full object-contain"
                  autoPlay
                  controls
                  loop
                  muted={isMuted}
                  playsInline
                />
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
