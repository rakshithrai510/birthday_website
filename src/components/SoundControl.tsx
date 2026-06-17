'use client';

import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { getSynth } from '@/utils/audioSynth';

export default function SoundControl() {
  const [isMuted, setIsMuted] = useState(true); // Default to muted for auto-play compliance
  const [volume, setVolume] = useState(0.5);
  const [showSlider, setShowSlider] = useState(false);

  useEffect(() => {
    const synth = getSynth();
    synth.setMute(isMuted);
    synth.setVolume(volume);
  }, [isMuted, volume]);

  const toggleMute = () => {
    setIsMuted(!isMuted);
    // Trigger a soft sound upon toggling to test/initialize
    if (isMuted) {
      setTimeout(() => {
        getSynth().playNote(440, 0.4, 'sine');
      }, 100);
    }
  };

  return (
    <div 
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-3 py-2 rounded-full glass-panel shadow-2xl transition-all duration-300 hover:scale-105"
      onMouseEnter={() => setShowSlider(true)}
      onMouseLeave={() => setShowSlider(false)}
    >
      <button
        onClick={toggleMute}
        className="p-2 text-white/95 rounded-full hover:bg-white/10 transition-colors focus:outline-none"
        aria-label={isMuted ? "Unmute experience" : "Mute experience"}
      >
        {isMuted ? (
          <VolumeX className="w-5 h-5 text-red-400 animate-pulse" />
        ) : (
          <Volume2 className="w-5 h-5 text-green-400" />
        )}
      </button>

      <div 
        className={`flex items-center gap-2 overflow-hidden transition-all duration-300 ${
          showSlider ? 'w-24 opacity-100' : 'w-0 opacity-0'
        }`}
      >
        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={volume}
          onChange={(e) => setVolume(parseFloat(e.target.value))}
          className="w-20 h-1 accent-white bg-white/20 rounded-lg appearance-none cursor-pointer"
          aria-label="Adjust volume"
        />
      </div>
      
      {!isMuted && (
        <span className="text-[10px] tracking-widest text-white/40 uppercase pr-1 select-none">
          Live Audio
        </span>
      )}
    </div>
  );
}
