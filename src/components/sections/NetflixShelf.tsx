'use client';

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X, Film, Volume2, VolumeX, Eye } from 'lucide-react';
import { getSynth } from '@/utils/audioSynth';

interface NetflixShelfProps {
  manifest: any;
}

export default function NetflixShelf({ manifest }: NetflixShelfProps) {
  const [activeVideo, setActiveVideo] = useState<any | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const videoRefs = useRef<{ [key: number]: HTMLVideoElement | null }>({});

  const reels = manifest?.['her reels']?.videos || [];
  const looseReels = manifest?.['loose_reels']?.videos || [];
  
  // Combine all 45+ video files
  const allVideos = [...reels, ...looseReels];

  const handleCardClick = (video: any) => {
    setActiveVideo(video);
    const synth = getSynth();
    synth.playUnlock();
  };

  const handleMouseEnter = (idx: number) => {
    setHoveredIdx(idx);
    const synth = getSynth();
    synth.playClick();
    
    // Play the video element programmatically
    const video = videoRefs.current[idx];
    if (video) {
      video.play().catch(() => {});
    }
  };

  const handleMouseLeave = (idx: number) => {
    setHoveredIdx(null);
    const video = videoRefs.current[idx];
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
  };

  return (
    <section className="py-20 px-6 md:px-12 bg-zinc-950 flex flex-col justify-center relative overflow-hidden border-b border-zinc-900">
      <div className="absolute top-1/2 right-10 w-96 h-96 rounded-full bg-red-900/5 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full z-10 flex flex-col gap-6">
        {/* Section Header */}
        <div className="flex flex-col gap-2 max-w-xl text-left">
          <span className="text-xs font-mono font-bold tracking-widest text-red-500 uppercase flex items-center gap-1.5">
            <Film className="w-3.5 h-3.5 fill-current" />
            PALLIFLIX REELS // EXTRAS
          </span>
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-white font-sans">
            The Video Vault
          </h2>
          <p className="text-zinc-400 text-xs md:text-sm leading-relaxed font-light">
            All the reels, velocity clips, and candid video logs compiled into one interactive catalog. Hover to play a quick preview of any clip.
          </p>
        </div>

        {/* Video Horizontal Rows */}
        <div className="flex flex-col gap-8 mt-4">
          <div className="flex flex-col gap-3">
            <h3 className="text-xs md:text-sm font-bold tracking-wider text-zinc-400 uppercase font-mono pl-1">
              Curated Reels & Clips ({allVideos.length} videos)
            </h3>
            
            {/* Scrollable shelf */}
            <div 
              className="flex gap-4 overflow-x-auto py-3 scrollbar-none snap-x snap-mandatory" 
              style={{ scrollbarWidth: 'none' }}
            >
              {allVideos.map((video, idx) => {
                const isHovered = hoveredIdx === idx;
                
                return (
                  <motion.div
                    key={idx}
                    onMouseEnter={() => handleMouseEnter(idx)}
                    onMouseLeave={() => handleMouseLeave(idx)}
                    onClick={() => handleCardClick(video)}
                    whileHover={{ scale: 1.05 }}
                    className="min-w-[140px] md:min-w-[200px] aspect-[9/16] bg-zinc-900 border border-zinc-850 rounded-lg overflow-hidden shadow-lg snap-start flex-shrink-0 cursor-pointer relative group transition-all duration-300 hover:border-red-900/30 hover:shadow-red-950/10"
                  >
                    <div className="w-full h-full relative">
                      {/* Video Tag */}
                      <video
                        ref={el => { videoRefs.current[idx] = el; }}
                        src={video.path}
                        className="w-full h-full object-cover filter saturate-[0.8] brightness-[0.85] contrast-[1.02]"
                        muted
                        loop
                        playsInline
                        preload="metadata"
                      />

                      {/* Cover Play overlay when NOT hovered */}
                      {!isHovered && (
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent flex flex-col justify-end p-3 z-10">
                          <div className="w-8 h-8 rounded-full bg-zinc-950/80 border border-zinc-800 flex items-center justify-center mb-2 shadow">
                            <Play className="w-3.5 h-3.5 text-white fill-white ml-0.5" />
                          </div>
                          <span className="text-[9px] font-mono font-medium tracking-wide text-zinc-400 truncate max-w-[120px] md:max-w-[170px]">
                            {video.name.replace(/\.mp4$/i, '').substring(0, 15)}...
                          </span>
                        </div>
                      )}

                      {/* Hover Overlay detail */}
                      {isHovered && (
                        <div className="absolute inset-0 bg-black/30 flex items-center justify-center z-10 transition-opacity">
                          <div className="w-10 h-10 rounded-full bg-red-650 flex items-center justify-center shadow-lg transform scale-100 transition-transform">
                            <Eye className="w-4.5 h-4.5 text-white" />
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Video Lightbox Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center p-0 md:p-6"
          >
            {/* Inner frame */}
            <div className="relative w-full h-full md:max-w-2xl md:h-[90vh] bg-zinc-950 border-0 md:border border-zinc-900 rounded-none md:rounded-2xl overflow-hidden shadow-2xl flex flex-col">
              
              {/* Top toolbar */}
              <div className="p-4 bg-zinc-950 border-b border-zinc-900 flex items-center justify-between z-10">
                <span className="text-xs font-mono text-zinc-400 font-bold uppercase truncate max-w-[200px]">
                  Playing: {activeVideo.name}
                </span>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    className="p-2 bg-zinc-900 border border-zinc-850 rounded-lg text-zinc-300 hover:bg-zinc-800 transition-colors cursor-pointer"
                  >
                    {isMuted ? <VolumeX className="w-4 h-4 text-red-500" /> : <Volume2 className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={() => setActiveVideo(null)}
                    className="p-2 bg-zinc-900 border border-zinc-850 hover:bg-zinc-800 rounded-lg text-zinc-300 hover:text-white transition-all cursor-pointer"
                  >
                    <X className="w-4.5 h-4.5" />
                  </button>
                </div>
              </div>

              {/* Video frame */}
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
