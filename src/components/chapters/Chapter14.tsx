'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getSynth } from '@/utils/audioSynth';

export default function Chapter14() {
  const [step, setStep] = useState(-1);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Reveal steps sequentially once section is in view
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && step === -1) {
          setStep(0);
        }
      },
      { threshold: 0.5 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [step]);

  useEffect(() => {
    if (step === 0) {
      const synth = getSynth();
      synth.setChapterMood('reveal');
      synth.playCelebrationChimes();

      // Trigger steps one by one
      const t1 = setTimeout(() => setStep(1), 3000);
      const t2 = setTimeout(() => setStep(2), 6000);
      const t3 = setTimeout(() => setStep(3), 9000);
      const t4 = setTimeout(() => setStep(4), 12000);
      const t5 = setTimeout(() => setStep(5), 15000); // Start lanterns/fireworks celebration

      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
        clearTimeout(t4);
        clearTimeout(t5);
      };
    }
  }, [step]);

  useEffect(() => {
    if (step < 5) return;
    
    // Celebratory Canvas (Fireworks & Floating Lanterns)
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    // Celebration Entities
    const fireworks: Firework[] = [];
    const particles: Particle[] = [];
    const lanterns: Lantern[] = [];
    const confettis: Confetti[] = [];

    // Helper classes
    class Firework {
      x: number;
      y: number;
      targetY: number;
      speed: number;
      color: string;

      constructor() {
        this.x = Math.random() * width;
        this.y = height;
        this.targetY = Math.random() * (height * 0.4) + 50;
        this.speed = Math.random() * 4 + 4;
        this.color = `hsl(${Math.random() * 360}, 100%, 65%)`;
      }

      update() {
        this.y -= this.speed;
        if (this.y <= this.targetY) {
          // Explode
          this.explode();
          return false;
        }
        return true;
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color;
        ctx.fill();
        ctx.shadowBlur = 0; // reset
      }

      explode() {
        // Spawn particles
        const count = 40;
        for (let i = 0; i < count; i++) {
          particles.push(new Particle(this.x, this.y, this.color));
        }
      }
    }

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      color: string;
      alpha: number;
      decay: number;

      constructor(x: number, y: number, color: string) {
        this.x = x;
        this.y = y;
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 4 + 1.5;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;
        this.color = color;
        this.alpha = 1.0;
        this.decay = Math.random() * 0.015 + 0.015;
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
        ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 6;
        ctx.shadowColor = this.color;
        ctx.fill();
        ctx.restore();
      }
    }

    class Lantern {
      x: number;
      y: number;
      speed: number;
      size: number;
      flicker: number;

      constructor() {
        this.x = Math.random() * width;
        this.y = height + 50;
        this.speed = Math.random() * 0.6 + 0.3;
        this.size = Math.random() * 6 + 4;
        this.flicker = Math.random() * 0.2 + 0.8;
      }

      update() {
        this.y -= this.speed;
        this.x += Math.sin(this.y / 30) * 0.2; // slight wavering
        return this.y > -50;
      }

      draw() {
        if (!ctx) return;
        ctx.save();
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        const glow = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size * 2);
        glow.addColorStop(0, 'rgba(253, 186, 116, 0.9)'); // gold glow center
        glow.addColorStop(0.5, 'rgba(239, 68, 68, 0.45)'); // red outer
        glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = glow;
        ctx.shadowBlur = 15;
        ctx.shadowColor = 'rgba(253, 186, 116, 0.6)';
        ctx.fill();
        ctx.restore();
      }
    }

    class Confetti {
      x: number;
      y: number;
      w: number;
      h: number;
      vx: number;
      vy: number;
      color: string;

      constructor() {
        this.x = Math.random() * width;
        this.y = -20;
        this.w = Math.random() * 6 + 4;
        this.h = Math.random() * 12 + 6;
        this.vx = (Math.random() - 0.5) * 1.5;
        this.vy = Math.random() * 2 + 1;
        this.color = `hsl(${Math.random() * 360}, 100%, 65%)`;
      }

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
      // Semi-transparent background clear for trail sweeps
      ctx.fillStyle = 'rgba(0, 0, 0, 0.12)';
      ctx.fillRect(0, 0, width, height);

      // Periodically spawn fireworks
      if (Math.random() < 0.035) {
        fireworks.push(new Firework());
      }
      // Periodically spawn lanterns
      if (Math.random() < 0.02) {
        lanterns.push(new Lantern());
      }
      // Periodically spawn confetti
      if (Math.random() < 0.05) {
        confettis.push(new Confetti());
      }

      // Update and Draw
      for (let i = fireworks.length - 1; i >= 0; i--) {
        if (!fireworks[i].update()) {
          fireworks.splice(i, 1);
        } else {
          fireworks[i].draw();
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        if (!particles[i].update()) {
          particles.splice(i, 1);
        } else {
          particles[i].draw();
        }
      }

      for (let i = lanterns.length - 1; i >= 0; i--) {
        if (!lanterns[i].update()) {
          lanterns.splice(i, 1);
        } else {
          lanterns[i].draw();
        }
      }

      for (let i = confettis.length - 1; i >= 0; i--) {
        if (!confettis[i].update()) {
          confettis.splice(i, 1);
        } else {
          confettis[i].draw();
        }
      }

      animId = requestAnimationFrame(animate);
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener('resize', handleResize);
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [step]);

  return (
    <section 
      ref={containerRef}
      className="min-h-screen w-full relative flex flex-col justify-center items-center overflow-hidden bg-black text-white py-24 px-6 border-t border-zinc-900"
    >
      {/* Celebration Canvas */}
      {step >= 5 && (
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full z-0" />
      )}

      {/* Narrative Sequence overlay */}
      <div className="max-w-2xl w-full text-center z-10 flex flex-col items-center justify-center min-h-[400px]">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div
              key="step-0"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 1.5 }}
              className="flex flex-col gap-2"
            >
              <h2 className="text-5xl md:text-7xl font-serif text-yellow-400 font-extrabold tracking-tight"
                  style={{ textShadow: '0 0 30px rgba(234,179,8,0.2)' }}>
                Happy Birthday.
              </h2>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 1.2 }}
            >
              <p className="text-2xl md:text-4xl font-serif font-light text-zinc-200">
                Thank you for every smile.
              </p>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 1.2 }}
            >
              <p className="text-2xl md:text-4xl font-serif font-light text-zinc-200">
                Thank you for every memory.
              </p>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step-3"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 1.2 }}
            >
              <p className="text-2xl md:text-4xl font-serif italic text-zinc-300 font-extralight">
                This wasn&apos;t just a website.
              </p>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div
              key="step-4"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 1.5 }}
              className="flex flex-col gap-4"
            >
              <p className="text-xl md:text-3xl font-serif italic text-zinc-200 leading-relaxed font-light">
                &ldquo;It was every memory I wanted you to relive.&rdquo;
              </p>
            </motion.div>
          )}

          {step >= 5 && (
            <motion.div
              key="step-5"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 2 }}
              className="flex flex-col items-center gap-6 glass-panel p-8 md:p-12 rounded-3xl border border-yellow-500/20 max-w-md w-full shadow-[0_0_50px_rgba(253,186,116,0.06)]"
            >
              <h3 className="text-xs uppercase tracking-[0.3em] text-yellow-400 font-mono">
                The Archive Decrypted
              </h3>
              <p className="text-sm font-light text-zinc-300 leading-relaxed font-sans">
                May your year ahead be as bright as these lights, as magical as these scenes, and filled with infinite laughter.
              </p>
              <span className="h-[1px] w-24 bg-zinc-800" />
              <p className="font-serif italic text-base text-zinc-100">
                Happy Birthday, from the bottom of my heart.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
