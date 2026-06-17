'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Play, Pause, ChevronRight, ChevronLeft, Volume2, VolumeX, Heart, BookOpen, Grid } from 'lucide-react';
import { getSynth } from '@/utils/audioSynth';

interface CinematicModalProps {
  episode: {
    id: number;
    title: string;
    episodeCode: string;
    summary: string;
    text: string[];
    folder: string;
    sound: 'nostalgia' | 'funny' | 'drama' | 'capcut' | 'reveal';
    isFinale?: boolean;
    isCapCut?: boolean;
  };
  manifest: any;
  onClose: () => void;
}

export default function CinematicModal({ episode, manifest, onClose }: CinematicModalProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [mediaIdx, setMediaIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [typedText, setTypedText] = useState('');
  const [isMuted, setIsMuted] = useState(false);
  const [activeTab, setActiveTab] = useState<'narration' | 'gallery'>('narration');
  const [selectedMediaOverride, setSelectedMediaOverride] = useState<any | null>(null);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Extract images and videos from manifest
  const images = manifest?.[episode.folder]?.images || [];
  const videos = manifest?.[episode.folder]?.videos || [];
  const allMedia = [
    ...images.map((img: any) => ({ ...img, type: 'image' })),
    ...videos.map((vid: any) => ({ ...vid, type: 'video' }))
  ];

  const currentParagraph = episode.text[slideIdx] || '';

  // Typewriter effect for subtitles
  useEffect(() => {
    let currentLength = 0;
    setTypedText('');
    const textToType = currentParagraph;
    if (!textToType) return;

    const interval = setInterval(() => {
      if (currentLength < textToType.length) {
        setTypedText(textToType.substring(0, currentLength + 1));
        currentLength++;
        // Play a mechanical clicking sound for every few typed characters
        if (currentLength % 2 === 0) {
          getSynth().playClick();
        }
      } else {
        if (interval) clearInterval(interval);
      }
    }, 15);

    return () => clearInterval(interval);
  }, [slideIdx, currentParagraph]);

  // Handle slideshow timing
  useEffect(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (!isPlaying || allMedia.length === 0 || episode.isFinale || episode.isCapCut) return;

    // Slide every 6.5 seconds
    timerRef.current = setInterval(() => {
      handleNext();
    }, 6500);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [slideIdx, isPlaying, allMedia]);

  // Audio trigger on mount
  useEffect(() => {
    const synth = getSynth();
    synth.stopAll(); // Silence background drone
    
    // Play trigger specific sounds
    if (episode.sound === 'nostalgia') {
      synth.playChordNostalgia();
    } else if (episode.sound === 'drama') {
      synth.playChordDrama();
    } else if (episode.sound === 'funny') {
      synth.playFunnyBoing();
    } else if (episode.sound === 'reveal') {
      synth.playCelebrationChimes();
    }

    return () => {
      // Resume background loop upon exit
      const synth = getSynth();
      synth.stopAll();
      synth.startAmbientLoop();
    };
  }, [episode]);

  // CapCut montage runner
  const [capCutIdx, setCapCutIdx] = useState(0);
  const [capCutFlash, setCapCutFlash] = useState(false);
  useEffect(() => {
    if (!episode.isCapCut || !isPlaying) return;

    const interval = setInterval(() => {
      setCapCutFlash(true);
      setTimeout(() => setCapCutFlash(false), 80);

      const synth = getSynth();
      if (Math.random() > 0.4) {
        synth.playBeat();
      } else {
        synth.playWhoosh();
      }

      setCapCutIdx((prev) => (prev + 1) % allMedia.length);
    }, 650);

    return () => clearInterval(interval);
  }, [episode, isPlaying, allMedia]);

  // Celebratory Canvas Emitter (Fireworks & Lanterns)
  useEffect(() => {
    if (!episode.isFinale) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const fireworks: Firework[] = [];
    const particles: Particle[] = [];
    const lanterns: Lantern[] = [];
    const confettis: Confetti[] = [];

    class Firework {
      x = Math.random() * width;
      y = height;
      targetY = Math.random() * (height * 0.4) + 50;
      speed = Math.random() * 4 + 4;
      color = `hsl(${Math.random() * 360}, 100%, 65%)`;

      update() {
        this.y -= this.speed;
        if (this.y <= this.targetY) {
          const count = 35;
          for (let i = 0; i < count; i++) {
            particles.push(new Particle(this.x, this.y, this.color));
          }
          return false;
        }
        return true;
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      color: string;
      alpha: number = 1.0;
      decay: number = Math.random() * 0.015 + 0.015;

      constructor(x: number, y: number, color: string) {
        this.x = x;
        this.y = y;
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 3.5 + 1;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;
        this.color = color;
      }
      
      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vy += 0.04; // gravity
        this.alpha -= this.decay;
        return this.alpha > 0;
      }

      draw() {
        if (!ctx) return;
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 4;
        ctx.shadowColor = this.color;
        ctx.fill();
        ctx.restore();
      }
    }

    class Lantern {
      x: number = Math.random() * width;
      y: number = height + 30;
      speed: number = Math.random() * 0.5 + 0.3;
      size: number = Math.random() * 5 + 3;

      update() {
        this.y -= this.speed;
        this.x += Math.sin(this.y / 40) * 0.15;
        return this.y > -50;
      }

      draw() {
        if (!ctx) return;
        ctx.save();
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        const glow = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size * 2);
        glow.addColorStop(0, 'rgba(253, 186, 116, 0.9)');
        glow.addColorStop(0.5, 'rgba(239, 68, 68, 0.4)');
        glow.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = glow;
        ctx.shadowBlur = 10;
        ctx.shadowColor = 'rgba(253, 186, 116, 0.5)';
        ctx.fill();
        ctx.restore();
      }
    }

    class Confetti {
      x: number = Math.random() * width;
      y: number = -20;
      w: number = Math.random() * 5 + 3;
      h: number = Math.random() * 10 + 5;
      vx: number = (Math.random() - 0.5) * 1.5;
      vy: number = Math.random() * 2 + 1;
      color: string = `hsl(${Math.random() * 360}, 100%, 65%)`;

      update() {
        this.x += this.vx;
        this.y += this.vy;
        return this.y < height + 20;
      }

      draw() {
        if (!ctx) return;
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.w, this.h);
      }
    }

    const animate = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.15)';
      ctx.fillRect(0, 0, width, height);

      if (Math.random() < 0.03) fireworks.push(new Firework());
      if (Math.random() < 0.015) lanterns.push(new Lantern());
      if (Math.random() < 0.04) confettis.push(new Confetti());

      for (let i = fireworks.length - 1; i >= 0; i--) {
        if (!fireworks[i].update()) fireworks.splice(i, 1);
        else fireworks[i].draw();
      }
      for (let i = particles.length - 1; i >= 0; i--) {
        if (!particles[i].update()) particles.splice(i, 1);
        else particles[i].draw();
      }
      for (let i = lanterns.length - 1; i >= 0; i--) {
        if (!lanterns[i].update()) lanterns.splice(i, 1);
        else lanterns[i].draw();
      }
      for (let i = confettis.length - 1; i >= 0; i--) {
        if (!confettis[i].update()) confettis.splice(i, 1);
        else confettis[i].draw();
      }

      animId = requestAnimationFrame(animate);
    };

    const handleResize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener('resize', handleResize);
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [episode]);

  const handleNext = () => {
    if (slideIdx < episode.text.length - 1) {
      setSlideIdx(prev => prev + 1);
      if (allMedia.length > 0) {
        setMediaIdx(prev => (prev + 1) % allMedia.length);
      }
      setSelectedMediaOverride(null);
      // Play a soft piano note on paragraph transitions
      getSynth().playNote(329.63, 0.8, 'sine');
    } else {
      setIsPlaying(false);
    }
  };

  const handlePrev = () => {
    if (slideIdx > 0) {
      setSlideIdx(prev => prev - 1);
      if (allMedia.length > 0) {
        setMediaIdx(prev => (prev - 1 + allMedia.length) % allMedia.length);
      }
      setSelectedMediaOverride(null);
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
    getSynth().setMute(!isMuted);
  };

  const currentMedia = selectedMediaOverride || allMedia[episode.isCapCut ? capCutIdx : mediaIdx];

  // Custom Fullscreen Climax Letter Layout
  if (episode.isFinale) {
    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center overflow-hidden"
      >
        {/* Fullscreen Video Background */}
        <div className="absolute inset-0 z-0">
          {allMedia[0]?.type === 'video' ? (
            <video
              ref={videoRef}
              src={allMedia[0].path}
              className="w-full h-full object-cover brightness-[0.25] saturate-[0.5] scale-102 filter blur-[2px]"
              autoPlay={isPlaying}
              loop
              muted
              playsInline
              preload="auto"
            />
          ) : (
            allMedia[0] && (
              <img
                src={allMedia[0].path}
                className="w-full h-full object-cover brightness-[0.25] saturate-[0.5] scale-102 filter blur-[2px]"
                alt=""
              />
            )
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/80" />
        </div>

        {/* Emitter Canvas overlay */}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full z-10 pointer-events-none" />

        {/* Cinematic Subtitles / Text - centered */}
        <div className="relative z-20 max-w-4xl w-full px-6 md:px-12 flex-1 flex items-center justify-center text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={slideIdx}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 1 }}
              className="flex flex-col gap-6 items-center"
            >
              <Heart className="w-10 h-10 text-red-500 fill-red-500/25 animate-pulse" />
              <p className="font-serif italic text-lg md:text-2xl text-zinc-150 leading-relaxed max-w-3xl drop-shadow-[0_4px_8px_rgba(0,0,0,0.9)]">
                {typedText}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls Overlay */}
        <div className="relative z-20 w-full max-w-4xl p-6 flex flex-col md:flex-row items-center justify-between gap-4 border-t border-zinc-900 bg-black/60 backdrop-blur-md">
          <div className="flex items-center gap-4 text-xs font-mono text-zinc-400">
            <span>FINALE CHAPTER</span>
            <span>{slideIdx + 1} / {episode.text.length}</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePrev}
              disabled={slideIdx === 0}
              className="px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-xs font-bold disabled:opacity-40 hover:bg-zinc-800 transition-colors cursor-pointer flex items-center gap-1"
            >
              <ChevronLeft className="w-4.5 h-4.5" /> Prev
            </button>
            
            <button
              onClick={() => {
                if (slideIdx < episode.text.length - 1) {
                  handleNext();
                } else {
                  // Replay from beginning
                  setSlideIdx(0);
                  setMediaIdx(0);
                  setIsPlaying(true);
                  const synth = getSynth();
                  synth.playCelebrationChimes();
                }
              }}
              className="px-5 py-2 bg-red-650 hover:bg-red-750 text-white font-bold rounded-lg text-xs transition-colors cursor-pointer flex items-center gap-1 shadow-lg shadow-red-950/40"
            >
              {slideIdx < episode.text.length - 1 ? (
                <>Next <ChevronRight className="w-4.5 h-4.5" /></>
              ) : (
                "Replay Letter"
              )}
            </button>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleMute}
              className="p-2 bg-zinc-900 border border-zinc-800 rounded-lg text-zinc-350 hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              {isMuted ? <VolumeX className="w-4 h-4 text-red-500" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <button
              onClick={onClose}
              className="p-2 bg-zinc-900 border border-zinc-850 hover:border-red-900/50 rounded-lg text-zinc-350 hover:text-white transition-colors cursor-pointer font-bold text-xs px-4"
            >
              <X className="w-4 h-4 mr-1 inline" /> Close
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center p-0 md:p-6"
    >
      {/* CapCut flashing layout */}
      {episode.isCapCut && capCutFlash && (
        <div className="absolute inset-0 bg-white/30 z-30 pointer-events-none" />
      )}

      {/* Modal Main container */}
      <div className="relative w-full h-full md:max-w-5xl md:h-[82vh] bg-zinc-950 border-0 md:border border-zinc-900 rounded-none md:rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row z-10">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-40 p-2 bg-black/60 backdrop-blur-md rounded-full border border-zinc-850 hover:bg-zinc-800 text-white transition-all cursor-pointer hover:scale-105"
        >
          <X className="w-4.5 h-4.5" />
        </button>

        {/* Media Window - Left Side */}
        <div className="flex-1 bg-black relative flex items-center justify-center min-h-[40vh] md:min-h-0 border-b md:border-b-0 md:border-r border-zinc-900 overflow-hidden">
          <AnimatePresence mode="wait">
            {currentMedia ? (
              currentMedia.type === 'video' ? (
                <video
                  key={currentMedia.path}
                  ref={videoRef}
                  src={currentMedia.path}
                  className="w-full h-full object-cover filter saturate-[0.85] contrast-[1.02] brightness-[0.95]"
                  autoPlay={isPlaying && !selectedMediaOverride}
                  loop
                  muted
                  playsInline
                  preload="auto"
                />
              ) : (
                <motion.img
                  key={currentMedia.path}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.2 }}
                  src={currentMedia.path}
                  alt=""
                  className="w-full h-full object-cover filter saturate-[0.9] contrast-[1.01] brightness-[0.9]"
                />
              )
            ) : (
              <div className="text-zinc-650 font-mono text-[10px] uppercase">No Media Restored</div>
            )}
          </AnimatePresence>

          {/* Gallery Override Pause State */}
          {selectedMediaOverride && (
            <div className="absolute top-4 left-4 z-30 px-3 py-1.5 bg-black/80 backdrop-blur-md rounded-lg border border-zinc-800 flex items-center gap-2.5 text-xs text-zinc-300">
              <span className="font-mono text-[9px] text-red-500 font-bold">PAUSED SCENE PREVIEW</span>
              <button 
                onClick={() => {
                  setSelectedMediaOverride(null);
                  setIsPlaying(true);
                }}
                className="px-2 py-0.5 bg-red-600 text-white rounded text-[10px] hover:bg-red-700 font-bold transition-all cursor-pointer"
              >
                Resume Story
              </button>
            </div>
          )}

          {/* Ambient color grading overlays based on mood */}
          {episode.sound === 'drama' && (
            <div className="absolute inset-0 bg-rose-500/5 mix-blend-color pointer-events-none" />
          )}
          {episode.sound === 'nostalgia' && (
            <div className="absolute inset-0 bg-amber-500/5 mix-blend-color pointer-events-none" />
          )}

          {/* Typewriter Overlay Subtitles */}
          {!selectedMediaOverride && (
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/80 to-transparent p-6 pt-16 z-25 text-center flex flex-col gap-2">
              <div className="max-w-2xl mx-auto">
                <p 
                  className="font-serif italic text-sm md:text-base text-zinc-150 tracking-wide min-h-[44px] leading-relaxed drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
                >
                  {typedText}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Details & Controls Column - Right Side (320px) */}
        <div className="w-full md:w-[320px] bg-zinc-950 flex flex-col border-t border-zinc-900 md:border-t-0 font-sans z-10 shrink-0">
          {/* Tab Navigation Menu */}
          <div className="flex border-b border-zinc-900 text-xs font-bold text-zinc-400 select-none">
            <button
              onClick={() => setActiveTab('narration')}
              className={`flex-1 py-3.5 flex items-center justify-center gap-1.5 border-b-2 transition-colors cursor-pointer ${
                activeTab === 'narration' 
                  ? 'border-red-650 text-white bg-zinc-900/30' 
                  : 'border-transparent hover:text-white'
              }`}
            >
              <BookOpen className="w-4.5 h-4.5" /> Narration
            </button>
            <button
              onClick={() => setActiveTab('gallery')}
              className={`flex-1 py-3.5 flex items-center justify-center gap-1.5 border-b-2 transition-colors cursor-pointer ${
                activeTab === 'gallery' 
                  ? 'border-red-650 text-white bg-zinc-900/30' 
                  : 'border-transparent hover:text-white'
              }`}
            >
              <Grid className="w-4.5 h-4.5" /> Clips & Photos ({allMedia.length})
            </button>
          </div>

          {/* Tab Content Window */}
          <div className="flex-1 p-5 overflow-y-auto max-h-[30vh] md:max-h-none">
            {activeTab === 'narration' ? (
              <div className="flex flex-col gap-4">
                <span className="text-[9px] tracking-widest text-red-500 font-bold font-mono">
                  {episode.episodeCode} // {episode.sound.toUpperCase()}
                </span>
                <h3 className="text-lg font-black uppercase text-zinc-150 tracking-tight">
                  {episode.title}
                </h3>
                <span className="h-[1px] w-full bg-zinc-900" />
                <p className="text-zinc-400 text-xs font-light leading-relaxed">
                  {episode.summary}
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                <span className="text-[10px] tracking-wider text-zinc-400 font-bold uppercase font-mono">
                  Browse Folder Assets
                </span>
                <p className="text-[10px] text-zinc-500 leading-normal font-light">
                  Click any thumbnail to preview. All {allMedia.length} files in this archive sector are listed below.
                </p>
                <div className="grid grid-cols-3 gap-2 mt-1">
                  {allMedia.map((media, idx) => (
                    <div
                      key={idx}
                      onClick={() => {
                        setSelectedMediaOverride(media);
                        setIsPlaying(false);
                      }}
                      className={`aspect-square rounded border overflow-hidden cursor-pointer bg-zinc-900 transition-all hover:scale-105 ${
                        currentMedia?.path === media.path 
                          ? 'border-red-600 ring-1 ring-red-600/30 scale-102 shadow-lg' 
                          : 'border-zinc-850 hover:border-zinc-700'
                      }`}
                    >
                      {media.type === 'video' ? (
                        <div className="w-full h-full relative flex items-center justify-center">
                          <video src={media.path} className="w-full h-full object-cover opacity-60" preload="metadata" />
                          <div className="absolute inset-0 bg-black/20" />
                          <Play className="w-4 h-4 text-white fill-white absolute" />
                        </div>
                      ) : (
                        <img src={media.path} className="w-full h-full object-cover" alt="" loading="lazy" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Controls Bar - Locked at Bottom of Panel */}
          {activeTab === 'narration' && (
            <div className="p-5 border-t border-zinc-900 flex flex-col gap-4 bg-zinc-950 mt-auto">
              <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500">
                <span>SCENE PLAYBACK:</span>
                <span>{slideIdx + 1} / {episode.text.length}</span>
              </div>

              {/* Progress tracker bar */}
              <div className="w-full h-1 bg-zinc-900 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-red-650 rounded-full transition-all duration-350"
                  style={{ width: `${((slideIdx + 1) / episode.text.length) * 100}%` }}
                />
              </div>

              {/* Play controls */}
              <div className="flex items-center justify-between mt-0.5">
                <div className="flex gap-2">
                  <button
                    onClick={handlePrev}
                    disabled={slideIdx === 0}
                    className="p-2 bg-zinc-900 border border-zinc-850 rounded-lg text-zinc-350 disabled:opacity-40 hover:bg-zinc-800 transition-colors cursor-pointer"
                    aria-label="Previous scene"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleNext}
                    disabled={slideIdx === episode.text.length - 1}
                    className="p-2 bg-zinc-900 border border-zinc-850 rounded-lg text-zinc-350 disabled:opacity-40 hover:bg-zinc-800 transition-colors cursor-pointer"
                    aria-label="Next scene"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setIsPlaying(!isPlaying);
                      if (selectedMediaOverride) {
                        setSelectedMediaOverride(null);
                      }
                    }}
                    className="p-2 bg-zinc-900 border border-zinc-850 rounded-lg text-zinc-350 hover:bg-zinc-800 transition-colors cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current animate-pulse" />}
                  </button>
                  <button
                    onClick={toggleMute}
                    className="p-2 bg-zinc-900 border border-zinc-850 rounded-lg text-zinc-350 hover:bg-zinc-800 transition-colors cursor-pointer"
                  >
                    {isMuted ? <VolumeX className="w-4 h-4 text-red-500" /> : <Volume2 className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
