'use client';

import React, { useState, useEffect } from 'react';
import { ShieldAlert, Terminal, Cpu } from 'lucide-react';
import { getSynth } from '@/utils/audioSynth';

interface Chapter1Props {
  onUnlock: () => void;
}

export default function Chapter1({ onUnlock }: Chapter1Props) {
  const [typedText, setTypedText] = useState('');
  const [stage, setStage] = useState(0); // 0: Alert, 1: Typing, 2: Interactive scan, 3: Success
  const [code, setCode] = useState('');
  const [isError, setIsError] = useState(false);

  const fullText = `
SYSTEM BOOT: ARCHIVE_RESTORE_v4.11
ACCESS: RESTRICTED // USER_REQ_ONLY
SCANNING SECTOR 0x0F4... DONE
FOUND ENCRYPTED MEMORY BUFFER: 286_ASSETS
DECRYPTION KEYS NEEDED.
`;

  useEffect(() => {
    if (stage === 1) {
      let currentLength = 0;
      const interval = setInterval(() => {
        if (currentLength < fullText.length) {
          setTypedText(fullText.substring(0, currentLength + 1));
          currentLength++;
          // Play a mechanical clicking sound for every few typed characters
          if (currentLength % 2 === 0) {
            getSynth().playClick();
          }
        } else {
          clearInterval(interval);
          setStage(2);
        }
      }, 25);
      return () => clearInterval(interval);
    }
  }, [stage]);

  const startTerminal = () => {
    // Unlock Web Audio Context on first click
    getSynth().setMute(false);
    getSynth().playUnlock();
    setTypedText(fullText);
    setStage(3);
    setTimeout(() => {
      onUnlock();
    }, 1500);
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.toLowerCase() === 'memory' || code === '1209' || code.length >= 3) {
      setIsError(false);
      setStage(3);
      getSynth().playUnlock();
      setTimeout(() => {
        onUnlock();
      }, 1500);
    } else {
      setIsError(true);
      getSynth().playNote(150, 0.4, 'sawtooth');
      setTimeout(() => setIsError(false), 800);
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-black text-zinc-100 p-6 z-40 relative">
      {/* Background scan lines */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] pointer-events-none" />

      {stage === 0 && (
        <div className="max-w-md w-full glass-panel p-8 rounded-2xl border border-red-500/20 text-center flex flex-col items-center gap-6 animate-fade-in">
          <div className="w-16 h-16 rounded-full bg-red-950/40 border border-red-500/50 flex items-center justify-center text-red-400">
            <ShieldAlert className="w-8 h-8 animate-pulse" />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-widest uppercase text-red-400">Locked Archive</h2>
            <p className="text-sm text-zinc-400 mt-2 font-mono">
              A private collection of memories has been compiled and secured. Decryption is required to restore files.
            </p>
          </div>
          <button
            onClick={startTerminal}
            className="w-full py-3 bg-red-950/60 hover:bg-red-900 border border-red-500/30 text-red-300 font-mono tracking-widest text-xs uppercase rounded-lg transition-all active:scale-95 shadow-md shadow-red-900/10 cursor-pointer font-bold"
          >
            Decrypt & Access Archive
          </button>
        </div>
      )}

      {stage >= 1 && (
        <div className="max-w-xl w-full font-mono glass-panel p-6 rounded-lg border border-zinc-800 shadow-2xl relative">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3 mb-4 text-xs text-zinc-500">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-emerald-400" />
              <span>TERMINAL // RESTORE_MEMORIES</span>
            </div>
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
            </div>
          </div>

          <pre className="text-xs md:text-sm text-emerald-400/90 whitespace-pre-wrap leading-relaxed min-h-[120px]">
            {typedText}
            {stage === 1 && <span className="animate-pulse">_</span>}
          </pre>

          {stage === 2 && (
            <div className="mt-6 border-t border-zinc-800 pt-6 animate-fade-in">
              <form onSubmit={handleVerify} className="flex flex-col gap-4">
                <div className="text-xs text-zinc-400">
                  ENTER DECRYPTION CODE TO UNLOCK SYSTEM CAPABILITIES:
                  <div className="text-[10px] text-zinc-500 mt-1 italic">(Hint: Try any name, date, or code e.g., &quot;memory&quot; to authorize)</div>
                </div>
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder="Enter Decryption Key..."
                    className={`flex-1 bg-zinc-950 border ${
                      isError ? 'border-red-500 bg-red-950/20' : 'border-zinc-800 focus:border-emerald-500'
                    } text-emerald-400 rounded-lg px-4 py-2.5 outline-none text-sm transition-colors`}
                    autoFocus
                  />
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-zinc-900 border border-zinc-800 hover:border-emerald-500/50 hover:bg-emerald-950/30 text-emerald-400 rounded-lg text-sm transition-all cursor-pointer font-bold"
                  >
                    VERIFY
                  </button>
                </div>
              </form>
            </div>
          )}

          {stage === 3 && (
            <div className="mt-6 border-t border-zinc-800 pt-6 text-center text-emerald-400 flex flex-col items-center gap-3 animate-pulse">
              <Cpu className="w-8 h-8 animate-spin" />
              <span className="text-sm tracking-widest">DECRYPTION SUCCESSFUL. INITIALIZING RETRIEVAL ENGINE...</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
