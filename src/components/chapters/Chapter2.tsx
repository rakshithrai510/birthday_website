'use client';

import React, { useState, useEffect } from 'react';
import { getSynth } from '@/utils/audioSynth';

interface Chapter2Props {
  manifest: any;
  onComplete: () => void;
}

export default function Chapter2({ manifest, onComplete }: Chapter2Props) {
  const [progress, setProgress] = useState(0);
  const [displayedImages, setDisplayedImages] = useState<string[]>([]);
  const [currentFile, setCurrentFile] = useState('');

  // Collect a subset of random images to float in the background
  useEffect(() => {
    if (!manifest) return;
    const allImages: string[] = [];
    Object.keys(manifest).forEach((folderKey) => {
      manifest[folderKey].images.forEach((img: any) => {
        allImages.push(img.path);
      });
    });
    // Shuffle and pick 12
    const shuffled = allImages.sort(() => 0.5 - Math.random());
    setDisplayedImages(shuffled.slice(0, 14));
  }, [manifest]);

  useEffect(() => {
    // Start ambient background music
    getSynth().startAmbientLoop();
    getSynth().setChapterMood('signal');

    let currentProgress = 0;
    const interval = setInterval(() => {
      if (currentProgress < 100) {
        currentProgress += Math.floor(Math.random() * 8) + 2;
        if (currentProgress > 100) currentProgress = 100;
        
        setProgress(currentProgress);
        
        // Play scanner tone at intervals
        if (currentProgress % 20 === 0 || currentProgress === 100) {
          getSynth().playScanBeep();
        }

        // Cycle text indicating current files loading
        if (displayedImages.length > 0) {
          const fileIndex = Math.floor((currentProgress / 100) * displayedImages.length);
          const currentImgPath = displayedImages[Math.min(fileIndex, displayedImages.length - 1)];
          if (currentImgPath) {
            setCurrentFile(currentImgPath.split('/').pop() || '');
          }
        }
      } else {
        clearInterval(interval);
        setTimeout(() => {
          onComplete();
        }, 1200);
      }
    }, 250);

    return () => clearInterval(interval);
  }, [displayedImages, onComplete]);

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-black text-white overflow-hidden p-6 z-30 relative">
      {/* Floating fragments */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        {displayedImages.map((src, index) => {
          // Semi-random positioning and animation delay
          const x = (index * 27) % 90;
          const y = (index * 19) % 90;
          const delay = index * 0.4;
          const scale = 0.5 + ((index % 3) * 0.25);
          
          return (
            <div
              key={index}
              className="absolute w-28 h-28 md:w-36 md:h-36 bg-zinc-900 border border-zinc-800 rounded-lg p-1.5 overflow-hidden transition-all duration-1000 animate-fade-in"
              style={{
                left: `${x + 5}%`,
                top: `${y + 5}%`,
                transform: `scale(${scale}) rotate(${(index * 13) % 45 - 22}deg)`,
                animationDelay: `${delay}s`,
                opacity: progress / 100 > index / displayedImages.length ? 1 : 0
              }}
            >
              <img
                src={src}
                alt=""
                className="w-full h-full object-cover filter grayscale sepia opacity-70 rounded"
                loading="lazy"
              />
            </div>
          );
        })}
      </div>

      {/* Cyber Grid scanning line */}
      <div className="absolute top-0 left-0 w-full h-[3px] bg-emerald-500/50 shadow-[0_0_15px_#10b981] animate-[scan_3s_ease-in-out_infinite]" />

      <div className="max-w-md w-full glass-panel p-8 rounded-2xl border border-zinc-800 z-10 flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <h2 className="text-sm font-mono tracking-widest text-emerald-400 uppercase">Archive Restored</h2>
          <h1 className="text-xl font-bold tracking-tight">Decryption & Loading Sequence</h1>
        </div>

        <div className="flex flex-col gap-2 font-mono text-[10px] text-zinc-400">
          <div className="flex justify-between">
            <span>FILE MEMORY BLOCK:</span>
            <span className="text-emerald-400">{currentFile || 'scanning...'}</span>
          </div>
          <div className="flex justify-between">
            <span>MEMORIES SCRAPE STATE:</span>
            <span className="text-emerald-400">{progress}%</span>
          </div>
        </div>

        {/* Progress Bar Container */}
        <div className="w-full h-2 bg-zinc-950 border border-zinc-800 rounded-full overflow-hidden">
          <div 
            className="h-full bg-emerald-500 rounded-full transition-all duration-300 shadow-[0_0_8px_#10b981]"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex items-center justify-between text-[10px] text-zinc-500 font-mono">
          <span>MEMORIES SCRAPED: {Math.round((progress / 100) * 286)} / 286</span>
          <span className="animate-pulse">LOADING MEMORY STREAM...</span>
        </div>
      </div>
      
      {/* Scan Animation Rule */}
      <style jsx>{`
        @keyframes scan {
          0% { top: 0%; }
          50% { top: 100%; }
          100% { top: 0%; }
        }
      `}</style>
    </div>
  );
}
