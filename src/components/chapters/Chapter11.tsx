'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Info, X, Volume2, VolumeX, RotateCcw } from 'lucide-react';
import { getSynth } from '@/utils/audioSynth';

interface Chapter11Props {
  manifest: any;
}

export default function Chapter11({ manifest }: Chapter11Props) {
  const [activeMedia, setActiveMedia] = useState<any | null>(null);
  const [heroMuted, setHeroMuted] = useState(true);
  const videoRefs = useRef<{[key: string]: HTMLVideoElement | null}>({});

  useEffect(() => {
    getSynth().setChapterMood('drama');
  }, []);

  // Parse assets from manifest
  const getCategoryList = (categoryKey: string, type: 'images' | 'videos') => {
    if (!manifest || !manifest[categoryKey]) return [];
    return manifest[categoryKey][type] || [];
  };

  const childhoodPics = getCategoryList('her childhood', 'images');
  const funnyPics = getCategoryList('her funny', 'images');
  const funnyVids = getCategoryList('her funny', 'videos');
  const portraitPics = getCategoryList('her single good pics', 'images');
  const singleVids = getCategoryList('her single good pics', 'videos');
  const couplePics = getCategoryList('me and her', 'images');
  const gangPics = getCategoryList('our gang', 'images');
  const gangVids = getCategoryList('our gang', 'videos');
  const rootVids = getCategoryList('root', 'videos');

  // Define Netflix categories using manifest data
  const rows = [
    {
      title: "Continue Watching",
      items: [
        ...rootVids.slice(0, 3).map((v: any) => ({ ...v, type: 'video', category: 'Root' })),
        ...couplePics.slice(4, 7).map((p: any) => ({ ...p, type: 'image', category: 'Me & Her' }))
      ]
    },
    {
      title: "Romance (Best of Me & Her)",
      items: [
        ...singleVids.slice(0, 4).map((v: any) => ({ ...v, type: 'video', category: 'Romance' })),
        ...couplePics.slice(8, 12).map((p: any) => ({ ...p, type: 'image', category: 'Me & Her' }))
      ]
    },
    {
      title: "Comedy Specials (Funny Moments)",
      items: [
        ...funnyVids.map((v: any) => ({ ...v, type: 'video', category: 'Comedy' })),
        ...funnyPics.slice(8, 14).map((p: any) => ({ ...p, type: 'image', category: 'Funny' }))
      ]
    },
    {
      title: "Special Episodes (Our Gang)",
      items: [
        ...gangVids.map((v: any) => ({ ...v, type: 'video', category: 'Gang' })),
        ...gangPics.slice(4, 10).map((p: any) => ({ ...p, type: 'image', category: 'Gang' }))
      ]
    }
  ];

  // Billboard/Hero Media
  const billboardVideo = singleVids[5] || rootVids[4] || { path: 'https://res.cloudinary.com/dyni5v6kd/video/upload/v1781720531/pallaflix/root/VID-20241113-WA0163.mp4' };

  const handleCardClick = (item: any) => {
    getSynth().playClick();
    setActiveMedia(item);
  };

  const handleCardHoverStart = (id: string) => {
    const vid = videoRefs.current[id];
    if (vid) {
      vid.play().catch(() => {});
    }
  };

  const handleCardHoverEnd = (id: string) => {
    const vid = videoRefs.current[id];
    if (vid) {
      vid.pause();
      vid.currentTime = 0;
    }
  };

  return (
    <section className="bg-zinc-950 text-zinc-100 min-h-screen w-full relative border-t border-zinc-900 pb-20 select-none">
      {/* Netflix Branding Navbar */}
      <div className="w-full bg-gradient-to-b from-black/80 to-transparent absolute top-0 left-0 z-30 px-6 md:px-12 py-4 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <span className="text-3xl font-black tracking-tighter text-red-600 font-sans">NETFLIX</span>
          <nav className="hidden md:flex items-center gap-5 text-xs text-zinc-300 font-medium font-sans">
            <span className="text-white font-bold cursor-pointer">Home</span>
            <span className="hover:text-white cursor-pointer transition-colors">Episodes</span>
            <span className="hover:text-white cursor-pointer transition-colors">Movies</span>
            <span className="hover:text-white cursor-pointer transition-colors">My List</span>
          </nav>
        </div>
        <span className="text-xs uppercase tracking-widest text-zinc-400 font-mono">Chapter 11 // Theatre</span>
      </div>

      {/* Billboard Hero Section */}
      <div className="relative w-full h-[65vh] md:h-[80vh] bg-black overflow-hidden flex items-end">
        <div className="absolute inset-0 z-0">
          <video
            src={billboardVideo.path}
            className="w-full h-full object-cover brightness-[0.6] saturate-[0.8]"
            autoPlay
            loop
            muted={heroMuted}
            playsInline
            preload="metadata"
          />
          {/* Overlay mask */}
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-black/40" />
        </div>

        {/* Billboard Details */}
        <div className="max-w-xl z-10 px-6 md:px-12 pb-16 md:pb-24 flex flex-col gap-4 items-start animate-fade-in font-sans">
          <span className="text-xs font-mono font-bold tracking-widest text-zinc-400 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-ping" />
            POPULAR MEMORY SERIES
          </span>
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-white">
            THE STORY OF YOU
          </h1>
          <p className="text-zinc-300 text-xs md:text-sm leading-relaxed max-w-sm">
            Restored segments from the private memories index. Decrypted files play inside categorized reels below.
          </p>
          <div className="flex items-center gap-3 mt-2">
            <button 
              onClick={() => handleCardClick({ ...billboardVideo, type: 'video', name: 'Billboard' })}
              className="px-6 py-2.5 bg-white text-black hover:bg-zinc-200 font-bold rounded flex items-center gap-2 text-xs uppercase transition-all active:scale-95 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" /> Play
            </button>
            <button 
              onClick={() => setHeroMuted(!heroMuted)}
              className="p-2.5 bg-zinc-800/60 border border-zinc-700 hover:bg-zinc-700 rounded-full text-white transition-all cursor-pointer"
            >
              {heroMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Netflix rows */}
      <div className="relative z-10 px-6 md:px-12 -mt-16 md:-mt-24 flex flex-col gap-12 overflow-hidden">
        {rows.map((row, rowIdx) => {
          if (row.items.length === 0) return null;
          
          return (
            <div key={rowIdx} className="flex flex-col gap-3">
              <h2 className="text-lg md:text-xl font-bold tracking-tight text-zinc-100 font-sans pl-1">
                {row.title}
              </h2>
              
              {/* Horizontal scroll rack */}
              <div className="flex gap-4 overflow-x-auto py-4 scrollbar-none snap-x snap-mandatory" style={{ scrollbarWidth: 'none' }}>
                {row.items.map((item: any, itemIdx: any) => {
                  const cardId = `${rowIdx}-${itemIdx}`;
                  return (
                    <motion.div
                      key={itemIdx}
                      whileHover={{ scale: 1.05, y: -4 }}
                      onHoverStart={() => item.type === 'video' && handleCardHoverStart(cardId)}
                      onHoverEnd={() => item.type === 'video' && handleCardHoverEnd(cardId)}
                      onClick={() => handleCardClick(item)}
                      className="min-w-[180px] md:min-w-[240px] aspect-[16/10] bg-zinc-900 border border-zinc-850 rounded-md overflow-hidden shadow-lg snap-start flex-shrink-0 cursor-pointer relative group"
                    >
                      <div className="w-full h-full relative">
                        {item.type === 'video' ? (
                          <>
                            {/* Static placeholder thumbnail or cover */}
                            <div className="absolute inset-0 bg-zinc-800 flex items-center justify-center text-zinc-600 font-mono text-[9px] uppercase">
                              Hover to Play
                            </div>
                            <video
                              ref={(el) => { videoRefs.current[cardId] = el; }}
                              src={item.path}
                              className="w-full h-full object-cover absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity"
                              muted
                              loop
                              playsInline
                              preload="metadata"
                            />
                          </>
                        ) : (
                          <img
                            src={item.path}
                            alt=""
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/0 to-transparent flex items-end p-3 z-20">
                          <div className="flex flex-col gap-0.5">
                            <span className="text-[8px] font-mono tracking-widest text-red-500 uppercase font-bold">
                              {item.category}
                            </span>
                            <span className="text-[10px] font-bold text-white tracking-wide truncate max-w-[150px] font-sans">
                              {item.name}
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Cinematic Fullscreen Modal Player */}
      <AnimatePresence>
        {activeMedia && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 md:p-10"
          >
            <div className="relative max-w-4xl w-full bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
              {/* Close Button */}
              <button 
                onClick={() => setActiveMedia(null)}
                className="absolute top-4 right-4 z-50 p-2.5 bg-black/60 backdrop-blur-md border border-zinc-800 rounded-full hover:bg-zinc-800 text-white transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Media Player Column */}
              <div className="flex-1 bg-black aspect-video md:aspect-auto md:h-[500px] flex items-center justify-center relative">
                {activeMedia.type === 'video' ? (
                  <video
                    src={activeMedia.path}
                    className="w-full h-full object-contain"
                    controls
                    autoPlay
                    loop
                    playsInline
                    preload="auto"
                  />
                ) : (
                  <img
                    src={activeMedia.path}
                    alt=""
                    className="w-full h-full object-contain"
                  />
                )}
              </div>

              {/* Details Column */}
              <div className="w-full md:w-[320px] p-6 flex flex-col justify-between font-sans bg-zinc-900 border-t md:border-t-0 md:border-l border-zinc-800">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono font-bold text-emerald-400">99% Match</span>
                    <span className="text-xs text-zinc-400">2026</span>
                    <span className="text-[10px] px-1 border border-zinc-600 rounded text-zinc-400">HD</span>
                  </div>
                  <h3 className="text-2xl font-black uppercase text-white tracking-tight">
                    {activeMedia.name.split('.')[0].substring(0, 24)}
                  </h3>
                  <p className="text-zinc-400 text-xs leading-relaxed font-light">
                    A cinematic segment capturing unique laughter and authentic vibes. Locked and decrypted inside the private memory vault of the Story of You series.
                  </p>
                </div>

                <div className="flex flex-col gap-2 mt-6 md:mt-0 pt-4 border-t border-zinc-800 text-xs text-zinc-500 font-mono">
                  <div><span className="text-zinc-400">Cast:</span> You, Me, Friends</div>
                  <div><span className="text-zinc-400">Tags:</span> Nostalgia, Romance, Comedy</div>
                  <div><span className="text-zinc-400">Ref:</span> MEM_BLOCK_SECURE</div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
