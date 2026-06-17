'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Heart, Search, Bell } from 'lucide-react';

import Chapter1 from '@/components/chapters/Chapter1';
import Chapter2 from '@/components/chapters/Chapter2';
import SmoothScroll from '@/components/SmoothScroll';
import SoundControl from '@/components/SoundControl';

// Import newly developed scrollable sections
import ChildhoodWall from '@/components/sections/ChildhoodWall';
import ComicGrid from '@/components/sections/ComicGrid';
import FriendsClothesline from '@/components/sections/FriendsClothesline';
import InstagramReels from '@/components/sections/InstagramReels';
import DraggableScrapbook from '@/components/sections/DraggableScrapbook';
import SpotifyWrapped from '@/components/sections/SpotifyWrapped';
import StoryTimeline from '@/components/sections/StoryTimeline';

import { getSynth } from '@/utils/audioSynth';

export default function Home() {
  const [unlocked, setUnlocked] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [manifest, setManifest] = useState<any>(null);
  const [showNotifications, setShowNotifications] = useState(false);
  const [unreadCount, setUnreadCount] = useState(3);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);


  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const synth = getSynth();
      synth.playClick();
    }
  };

  // Fetch the preprocessed assets manifest
  useEffect(() => {
    fetch('/assets/manifest.json')
      .then((res) => res.json())
      .then((data) => {
        setManifest(data);
      })
      .catch((err) => {
        console.error("Failed to load assets manifest:", err);
      });
  }, []);

  // Set initial synth volume/drone when page loads
  useEffect(() => {
    if (unlocked && loaded) {
      const synth = getSynth();
      synth.stopAll();
      synth.startAmbientLoop();
      synth.setChapterMood('signal');
    }
  }, [unlocked, loaded]);

  const billboardVideo = manifest?.['her overall short video']?.videos?.[0] || { path: 'https://res.cloudinary.com/dyni5v6kd/video/upload/v1781718456/pallaflix/her%20overall%20short%20video/WhatsApp_Video_2026-06-17_at_2.01.mp4' };

  return (
    <main className="w-full min-h-screen bg-black text-white relative">
      <AnimatePresence mode="wait">
        {/* Step 1: Unknown Signal Console */}
        {!unlocked && (
          <motion.div
            key="ch1"
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.8 }}
            className="w-full"
          >
            <Chapter1 onUnlock={() => setUnlocked(true)} />
          </motion.div>
        )}

        {/* Step 2: Decrypting & Loading Memories */}
        {unlocked && !loaded && (
          <motion.div
            key="ch2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full"
          >
            <Chapter2 manifest={manifest} onComplete={() => setLoaded(true)} />
          </motion.div>
        )}

        {/* Step 3: Scrollable Timeline Experience */}
        {unlocked && loaded && (
          <motion.div
            key="story-timeline-journey"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2 }}
            className="w-full relative bg-black"
          >
            {/* Global Smooth scroll & audio widgets */}
            <SmoothScroll />
            <SoundControl />

            {/* Premium Fixed Navigation Header */}
            <header className="w-full fixed top-0 z-40 bg-gradient-to-b from-black via-black/85 to-transparent px-6 md:px-12 py-4 flex items-center justify-between pointer-events-auto">
              <div className="flex items-center gap-8">
                <span 
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="netflix-logo text-3xl select-none cursor-pointer"
                >
                  PALLIFLIX
                </span>
                <nav className="hidden md:flex items-center gap-6 text-[10px] font-mono tracking-widest text-zinc-400 font-bold uppercase select-none">
                  <span onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-white cursor-pointer hover:text-red-500 transition-colors">Surprise Vault</span>
                  <span onClick={() => scrollToSection('childhood-wall')} className="cursor-pointer hover:text-white transition-colors">Childhood</span>
                  <span onClick={() => scrollToSection('comic-grid')} className="cursor-pointer hover:text-white transition-colors">Comic Strip</span>
                  <span onClick={() => scrollToSection('instagram-reels')} className="cursor-pointer hover:text-white transition-colors">Video Shelf</span>
                  <span onClick={() => scrollToSection('story-timeline')} className="cursor-pointer hover:text-white transition-colors">Timeline</span>
                </nav>
              </div>
              <div className="flex items-center gap-5 text-zinc-300 relative">
                <Search className="w-4.5 h-4.5 cursor-pointer hover:text-white transition-colors" />
                
                {/* Notification Bell with Badge */}
                <div className="relative">
                  <Bell 
                    onClick={() => {
                      setShowNotifications(!showNotifications);
                      setUnreadCount(0);
                      setShowProfileDropdown(false);
                    }}
                    className="w-4.5 h-4.5 cursor-pointer hover:text-white transition-colors" 
                  />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 bg-red-600 text-white text-[8px] font-black rounded-full w-4 h-4 flex items-center justify-center border border-black animate-pulse pointer-events-none select-none">
                      {unreadCount}
                    </span>
                  )}

                  {/* Dropdown Menu */}
                  <AnimatePresence>
                    {showNotifications && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute right-0 mt-3 w-80 bg-zinc-950/95 backdrop-blur-md border border-zinc-800 rounded-lg shadow-2xl p-4 flex flex-col gap-3 z-50 text-left font-sans"
                      >
                        <div className="flex items-center justify-between border-b border-zinc-900 pb-2">
                          <span className="text-xs font-bold uppercase tracking-wider text-zinc-400 font-mono">Notifications</span>
                          <span className="text-[9px] text-red-500 font-bold uppercase hover:underline cursor-pointer" onClick={() => setShowNotifications(false)}>Close</span>
                        </div>
                        <div className="flex flex-col gap-3 max-h-60 overflow-y-auto pr-1 select-none scrollbar-none">
                          <div className="flex gap-2.5 items-start text-xs border-b border-zinc-900/50 pb-2">
                            <span className="w-2 h-2 rounded-full bg-red-500 mt-1.5 shrink-0 animate-pulse" />
                            <div className="flex flex-col gap-0.5">
                              <p className="text-zinc-100 font-medium leading-relaxed">🎉 <strong>Happy Birthday, Palli!</strong> A custom memory archive has been compiled just for you today.</p>
                              <span className="text-[9px] text-zinc-500 font-mono">Just now</span>
                            </div>
                          </div>
                          <div className="flex gap-2.5 items-start text-xs border-b border-zinc-900/50 pb-2">
                            <span className="w-2 h-2 rounded-full bg-red-500 mt-1.5 shrink-0" />
                            <div className="flex flex-col gap-0.5">
                              <p className="text-zinc-100 font-medium leading-relaxed">🍿 Recommended: <strong>"A Special Trip Together"</strong> is trending 99% match based on your travel history.</p>
                              <span className="text-[9px] text-zinc-500 font-mono">10 minutes ago</span>
                            </div>
                          </div>
                          <div className="flex gap-2.5 items-start text-xs border-b border-zinc-900/50 pb-2">
                            <span className="w-2 h-2 rounded-full bg-red-500 mt-1.5 shrink-0" />
                            <div className="flex flex-col gap-0.5">
                              <p className="text-zinc-100 font-medium leading-relaxed">❤️ New Episode Release: <strong>"The Smartwatch"</strong> is now streaming. Warning: Keep tissues close.</p>
                              <span className="text-[9px] text-zinc-500 font-mono">1 hour ago</span>
                            </div>
                          </div>
                          <div className="flex gap-2.5 items-start text-xs pb-1">
                            <span className="text-xs mt-0.5 shrink-0">📸</span>
                            <div className="flex flex-col gap-0.5">
                              <p className="text-zinc-400 font-light leading-relaxed">Bhooshan uploaded a new bench photo to <strong>"Our SJEC Gang"</strong> gallery.</p>
                              <span className="text-[9px] text-zinc-500 font-mono">2 hours ago</span>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Profile Section */}
                <div className="relative">
                  <div 
                    onClick={() => {
                      setShowProfileDropdown(!showProfileDropdown);
                      setShowNotifications(false);
                    }}
                    className="w-8 h-8 rounded-md overflow-hidden border border-zinc-850 hover:border-red-600 transition-all cursor-pointer shadow-md select-none flex items-center justify-center bg-zinc-900"
                    title="Palli's Profile"
                  >
                    <img
                      src="https://res.cloudinary.com/dyni5v6kd/image/upload/v1781716636/pallaflix/her%20childhood/WhatsApp_Image_2026-06-16_at_10.07.48_PM.avif"
                      alt="Profile"
                      className="w-full h-full object-cover filter saturate-[0.85] brightness-[0.9]"
                    />
                  </div>

                  {/* Profile Dropdown Menu */}
                  <AnimatePresence>
                    {showProfileDropdown && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute right-0 mt-3 w-64 bg-zinc-950/95 backdrop-blur-md border border-zinc-800 rounded-lg shadow-2xl overflow-hidden z-50 text-left font-sans"
                      >
                        {/* Profile Header */}
                        <div className="p-4 border-b border-zinc-900 flex items-center gap-3 bg-zinc-900/30">
                          <div className="w-10 h-10 rounded-md overflow-hidden border border-zinc-700 bg-zinc-850">
                            <img
                              src="https://res.cloudinary.com/dyni5v6kd/image/upload/v1781716636/pallaflix/her%20childhood/WhatsApp_Image_2026-06-16_at_10.07.48_PM.avif"
                              alt="Palli Profile"
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex flex-col">
                            <span className="text-xs font-black text-white uppercase tracking-wide">Pallavi (Palli) ❤️</span>
                            <span className="text-[10px] text-zinc-500">Active Profile // VIP Guest</span>
                          </div>
                        </div>

                        {/* Profile Details List */}
                        <div className="p-4 flex flex-col gap-2.5 text-xs text-zinc-400 font-mono">
                          <div className="flex justify-between border-b border-zinc-900/50 pb-1.5">
                            <span className="text-zinc-500">Birthday:</span>
                            <span className="text-zinc-200">18 June 2002</span>
                          </div>
                          <div className="flex justify-between border-b border-zinc-900/50 pb-1.5">
                            <span className="text-zinc-500">Hometown:</span>
                            <span className="text-zinc-200">BC Road, Mangalore</span>
                          </div>
                          <div className="flex justify-between border-b border-zinc-900/50 pb-1.5">
                            <span className="text-zinc-500">Occupation:</span>
                            <span className="text-zinc-200">Infosys Trainee</span>
                          </div>
                          <div className="flex justify-between border-b border-zinc-900/50 pb-1.5">
                            <span className="text-zinc-500">SJEC Batch:</span>
                            <span className="text-zinc-200">MCA 2024 - 2026</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-zinc-500">Status:</span>
                            <span className="text-red-500 font-bold animate-pulse uppercase">Birthday Queen 👑</span>
                          </div>
                        </div>
                        
                        <div className="p-3 bg-zinc-900/40 border-t border-zinc-900 text-center">
                          <button 
                            onClick={() => setShowProfileDropdown(false)}
                            className="text-[10px] text-zinc-500 hover:text-white uppercase font-bold tracking-wider"
                          >
                            Close Profile Info
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </header>

            {/* Billboard Film-style Hero Header (100vh) */}
            <div className="relative w-full h-screen bg-black flex items-end">
              <div className="absolute inset-0 z-0">
                <video
                  src={billboardVideo.path}
                  className="w-full h-full object-cover brightness-[0.5] saturate-[0.8]"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-black/35" />
              </div>

              <div className="max-w-2xl z-10 px-6 md:px-12 pb-14 flex flex-col gap-3.5 items-start font-sans">
                <span className="text-[10px] font-mono font-bold tracking-widest text-red-500 flex items-center gap-1.5 bg-red-950/45 px-2.5 py-0.5 rounded border border-red-900/15 select-none">
                  <Heart className="w-3 h-3 text-red-500 fill-red-500/10 animate-pulse" />
                  RESTORED MEMORY VAULT // PALLI SURPRISE
                </span>
                <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-white drop-shadow-md select-none">
                  THE STORY OF YOU
                </h1>
                <p className="text-zinc-300 text-xs md:text-sm leading-relaxed max-w-lg drop-shadow-sm font-light">
                  A premium, scrollable biographical timeline dedicated to your college memories, trips, late-night conversations, and all the unspoken words. Keep scrolling down to read the story.
                </p>
              </div>
            </div>

            {/* Scrollable grid layout sections */}
            <div className="w-full flex flex-col">
              {/* SECTION 1: Childhood Polaroid Wall */}
              <div id="childhood-wall" className="scroll-mt-16">
                <ChildhoodWall manifest={manifest} />
              </div>

              {/* SECTION 2: Comic Halftone Panel */}
              <div id="comic-grid" className="scroll-mt-16">
                <ComicGrid manifest={manifest} />
              </div>

              {/* SECTION 3: Friends Clothesline (Our Gang) */}
              <div id="friends-clothesline" className="scroll-mt-16">
                <FriendsClothesline manifest={manifest} />
              </div>

              {/* SECTION 4: Smartphone Reels Grid */}
              <div id="instagram-reels" className="scroll-mt-16">
                <InstagramReels manifest={manifest} />
              </div>

              {/* SECTION 5: Draggable Scrapbook Wall (Me & You) */}
              <div id="scrapbook" className="scroll-mt-16">
                <DraggableScrapbook manifest={manifest} />
              </div>

              {/* SECTION 5: Spotify Wrapped Metrics */}
              <div id="spotify-wrapped" className="scroll-mt-16">
                <SpotifyWrapped />
              </div>

              {/* SECTION 6: The Grand Story Climax (Entire story timeline at the last) */}
              <div id="story-timeline" className="scroll-mt-16">
                <StoryTimeline />
              </div>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
