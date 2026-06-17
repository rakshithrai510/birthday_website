'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getSynth } from '@/utils/audioSynth';
import { Heart, Volume2, VolumeX, ChevronDown, Award } from 'lucide-react';

export default function StoryTimeline() {
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const chapters = [
    {
      id: 0,
      title: "Prologue: The Childish Spark",
      episodeCode: "S1:E0",
      date: "June 2002",
      mood: "nostalgia" as const,
      text: [
        "Long before the college gates opened, before the late-night text messages and the shared rides, your story began. You were born on June 18, 2002, in the quiet town of BC Road, Mangalore.",
        "I came to know you as a girl of beautiful contrasts—childish and playful at times, yet carrying a mature depth that set you apart. You knew when to laugh, and you knew when to hold a serious conversation.",
        "This was the spark that would soon light up my entire world. A simple, pure soul whose presence was destined to change my life forever."
      ]
    },
    {
      id: 1,
      title: "Bench 4 & 5",
      episodeCode: "S1:E1",
      date: "Feb 2024",
      mood: "nostalgia" as const,
      text: [
        "It was February 2024 when a new chapter began at St. Joseph Engineering College. A completely new beginning for both of us, under the high classroom ceilings.",
        "By the time my friends Bhooshan, Nithesh, Vikyath, and I walked in, late as usual, the classroom was packed. Only two empty benches remained—the fourth and fifth rows.",
        "You and your friends Sanjana, Prathiksha, and Shravyashree took the seats in the fourth row, and we sat directly behind you in the fifth. At that moment, neither of us knew those benches would become the birthplace of a million smiles.",
        "Our casual conversations turned into teasing, hair-pulling, and jokes. Slowly, our two benches merged into one circle. I didn't realize it then, but your laughter was already becoming the sound I listened for."
      ]
    },
    {
      id: 2,
      title: "Tiara 2024 (The Bike Ride)",
      episodeCode: "S1:E2",
      date: "March 2024",
      mood: "drama" as const,
      text: [
        "It was during the Tiara 2024 festival. The campus had gone quiet, and the night had fallen. Your brother called, asking you to meet him in Padil, four kilometers away.",
        "Out of all the people standing in that dark parking lot, you walked up to me and asked if he could drop you on my bike.",
        "To you, it was just a quick ride. But to me, it was a silent confession of trust. You felt safe enough to ask me, and that warmth stayed with me all the way down the highway."
      ]
    },
    {
      id: 3,
      title: "Cute & Childish: Your Playful Side",
      episodeCode: "S1:E3",
      date: "April 2024",
      mood: "funny" as const,
      text: [
        "You had this childish, playful spirit that could make the heaviest classroom feel light. You would pull my hair just to annoy me, make funny faces when the lecturers weren't looking, and laugh at the smallest jokes.",
        "I loved those moments. They were raw, happy, and completely yours. Even when college felt overwhelming, one glimpse of your playful smile was all it took to make me forget my worries.",
        "A collection of your silly selfies and candid giggles—because to me, your joy was the most beautiful thing in that entire college."
      ]
    },
    {
      id: 4,
      title: "Teases & Midnight Chats",
      episodeCode: "S1:E4",
      date: "May 2024",
      mood: "nostalgia" as const,
      text: [
        "Soon, the classroom teasing wasn't enough. Our conversations spilled over to WhatsApp, stretching until midnight, then 2 AM, and sometimes until the sky turned blue at 4 AM.",
        "We shared exam worries, competed over marks, and teased each other relentlessly. If I scored higher, you claimed I cheated; if you scored higher, I proudly took the loss.",
        "But then our conversations went deeper. You shared your past relationship, the heartbreak you had survived, and the pain of family and caste differences. As you spoke, I realized how much I trusted you, and how much my heart had started choosing you.",
        "Whenever we had a misunderstanding and stopped talking, my world became quiet and empty. It was then I realized your presence was no longer just a choice—it was a part of my everyday life."
      ]
    },
    {
      id: 5,
      title: "The Unspoken Truth",
      episodeCode: "S1:E5",
      date: "June 2024",
      mood: "drama" as const,
      text: [
        "The truth is, I had started developing feelings for you almost from the beginning. But since you had recently gone through a difficult breakup, I never wanted to burden you with my feelings or make things more complicated for you.",
        "At the same time, I had a genuine crush on one of our mutual friends. I told you about it, and you were genuinely happy for me. You even offered to help find out if she was available.",
        "When you told me she was already committed, I felt a quiet relief I couldn't explain. That was the moment I understood something I had been avoiding—no matter how much I tried to convince myself otherwise, my heart had already chosen you."
      ]
    },
    {
      id: 6,
      title: "Circles of Change",
      episodeCode: "S1:E6",
      date: "June 2024",
      mood: "funny" as const,
      text: [
        "In the second year of MCA, the circles began to split. Nithesh and Bhooshan moved toward another group, placing me in a painful position, trying to balance my time.",
        "I never wanted you to feel ignored. I wanted to sit with you, to laugh with you, even when the misunderstandings in the group made it difficult.",
        "But we carved out our own little sanctuary. Eating at restaurants, planning small outings, and sharing secrets outside the college walls—those became some of the happiest days of my life."
      ]
    },
    {
      id: 7,
      title: "Splash & Saree (Karinja)",
      episodeCode: "S2:E1",
      date: "August 2024",
      mood: "nostalgia" as const,
      text: [
        "There was that escape to Vismaya Water Park, where the assignments and exams faded into pure, splashing laughter. We were all just kids again, chasing the sun.",
        "But nothing prepared me for Karinja Temple. That was the first day you wore a saree in front of the group.",
        "You looked beautiful, Palli. I stood there, unable to find the right words, my heart beating a little faster as I took photos of you standing against the temple steps. I was so happy just to be the one holding the camera."
      ]
    },
    {
      id: 8,
      title: "The Munnar Bus",
      episodeCode: "S2:E2",
      date: "December 2024",
      mood: "drama" as const,
      text: [
        "Then came the industrial visit to Munnar. I had promised to save seats for you on the bus, but another group took them. I felt a heavy guilt, believing I had disappointed you.",
        "During that trip, I gathered the courage to ask you for a photo together—just the two of us. When you declined in front of everyone, it cut me deep. I quietly wondered if I was overstepping.",
        "But later, we spoke, the air cleared, and we took that photo together. Today, when I look at it, the initial sting is gone—only the warmth of your smile remains."
      ]
    },
    {
      id: 9,
      title: "The Smartwatch Confession",
      episodeCode: "S3:E1",
      date: "June 2025",
      mood: "drama" as const,
      text: [
        "Your birthday was approaching, and I wanted to give you something that mattered. For a month, I researched, saved up, and bought a smartwatch, pretending it was for my sister so you wouldn't find out.",
        "But when I gave it to you, you politely refused. My hands shook, my heart collapsed. I couldn't even look at you. I got on my bike and rode away, the tears blinding me—crying for the first time in my life for someone I truly loved.",
        "Later, we met in Padil. You told me you couldn't accept such an expensive gift, and you asked what I felt. I stopped hiding. I told you I loved you. We both cried together as the road went quiet. You asked me to promise to remain best friends, and I gave you that promise, because losing you completely was a pain I couldn't bear."
      ]
    },
    {
      id: 10,
      title: "The Birthday Shirt",
      episodeCode: "S3:E2",
      date: "Sep 2025",
      mood: "nostalgia" as const,
      text: [
        "A few months later, it was my birthday. You called me early in the morning, asking to meet in college before the crowds arrived.",
        "You surprised me with a shirt. It wasn't about the cost—it was the fact that your hands had chosen it for me. I wore it like a badge of honor.",
        "I set it as my profile picture, posted it on Instagram, and wore it whenever I wanted to feel close to you. It became my absolute favorite."
      ]
    },
    {
      id: 11,
      title: "The Farewell Photo",
      episodeCode: "S3:E3",
      date: "Dec 2025",
      mood: "nostalgia" as const,
      text: [
        "The final day of college arrived. Our farewell. You wore a beautiful saree, but a small misunderstanding kept us from speaking much.",
        "As the event ended, I asked you for one last photo. You smiled and agreed. That single picture quietly washed away the silence.",
        "But as I reached home, the emptiness set in. The classrooms, the benches, the late-night study chats—they were suddenly gone. I sat in the quiet, not knowing when I would see you again."
      ]
    },
    {
      id: 12,
      title: "Life After College",
      episodeCode: "S4:E1",
      date: "Jan 2026",
      mood: "nostalgia" as const,
      text: [
        "Even after college ended, we never completely lost contact. We continued talking through WhatsApp, although life slowly became busier for both of us.",
        "We had planned to move to Bangalore together. You would stay with your brother, and I would find a place nearby. Although we ended up in the same city, our schedules kept us apart—we never once had the chance to meet.",
        "Eventually, I returned to Mangalore after receiving an opportunity to work as a Flutter developer. You stayed in Bangalore, helping with your brother's child while preparing for your career. Distance slowly changed our routine—we still talked, but not as often as before."
      ]
    },
    {
      id: 13,
      title: "Graduation Day",
      episodeCode: "S4:E2",
      date: "Mar 2026",
      mood: "nostalgia" as const,
      text: [
        "Months later, our graduation ceremony brought us together again. At that time, we weren't talking because of another small misunderstanding.",
        "Even so, after the ceremony ended, I asked you if we could take a photo together. You smiled and agreed.",
        "Just like many times before, a simple photograph became the reason we started talking again. It reminded me that no matter how many disagreements we had, our friendship always found its way back."
      ]
    },
    {
      id: 14,
      title: "Telling You Again",
      episodeCode: "S4:E3",
      date: "Apr 2026",
      mood: "drama" as const,
      text: [
        "As time passed, I realized my feelings had never changed. One day, I honestly told you that I missed you deeply and still wanted you to be a part of my life forever.",
        "You listened patiently. For a brief moment, I felt hopeful—I thought perhaps you were beginning to see things differently.",
        "But the following day, you explained that you still wanted us to remain friends. You appreciated me, cared about me, and trusted me, but you couldn't see me as a life partner. Although it hurt, I respected your honesty."
      ]
    },
    {
      id: 15,
      title: "A Special Trip Together",
      episodeCode: "S4:E4",
      date: "May 2026",
      mood: "nostalgia" as const,
      text: [
        "Some time later, I asked if we could meet. At first you weren't sure, but eventually you agreed. That day became one of the happiest days of my life.",
        "I took you to my hometown. We watched a movie together, visited a restaurant, explored Bekal Fort, and spent the entire day talking and laughing.",
        "Before returning, you gave me a small dog-shaped keychain. It was a simple gift, but I treasured it because it came from you. That day, I told you once more that I was willing to wait—and you gently reminded me that we would always remain best friends."
      ]
    },
    {
      id: 16,
      title: "The Journey to Mysore",
      episodeCode: "S4:E5",
      date: "June 2026",
      mood: "nostalgia" as const,
      text: [
        "You were selected by Infosys for training in Mysore. You asked me to accompany you on the journey, and it made me incredibly happy.",
        "I took leave from work, bought chocolates, and carefully chose a flower bouquet, dreaming of a perfect trip.",
        "A booking error separated our seats at first, and I felt a quiet disappointment. But as the bus emptied, we sat together. For hours, we talked, laughed, and shared stories. Those hours on that KSRTC bus were absolute heaven to me."
      ]
    },
    {
      id: 17,
      title: "Infosys Mysore Campus",
      episodeCode: "S4:E6",
      date: "Jan 2026",
      mood: "drama" as const,
      text: [
        "After lunch in Mysore, we arrived at the Infosys campus. There, I tried to give you the chocolates and the bouquet I had carried all the way from Mangalore.",
        "Once again, you refused. The smartwatch memory rushed back, and in my frustration, I asked why you couldn't accept my tokens of love when I accepted yours. The conversation grew tense, and you asked me to return your gifts too.",
        "You walked through the gates into your new life, and I sat outside alone on the curb, before taking the long, silent journey back to Mangalore. Carrying that bouquet home was the heaviest ride of my life."
      ]
    },
    {
      id: 18,
      title: "Velocity Beats",
      episodeCode: "S4:E7",
      date: "Mar 2026",
      mood: "capcut" as const,
      text: [
        "A fast-paced velocity reels montage of you. Capturing every spark, every dynamic moment, and every beat of the music synced with your smile.",
        "Even in the video drafts and deleted takes, your energy remained the same—childish, bright, and completely alive."
      ]
    },
    {
      id: 19,
      title: "The Distance of Today",
      episodeCode: "S4:E8",
      date: "May 2026",
      mood: "drama" as const,
      text: [
        "You completed your training and started your career at Infosys. I returned to Mangalore, working as a Flutter developer, genuinely proud of every single step you take.",
        "Distance and busy schedules have slowed our conversations. Missed chats sometimes turn into small arguments, but they always fade.",
        "Because no matter the distance, every notification from you still brings a genuine smile to my face. You are still the first person I want to tell about my day."
      ]
    },
    {
      id: 20,
      title: "Happy Birthday, Palli ❤️",
      episodeCode: "S4:E9",
      date: "June 2026",
      mood: "reveal" as const,
      text: [
        "Happy Birthday, Palli. This story, these memories, this entire website—they aren't here to make you feel guilty, or to ask you for another chance, or to make you change your mind.",
        "It is simply a collection of moments that changed my life, a testament to the fact that you were the most beautiful chapter of my college years.",
        "On your birthday, I wish you endless success, health, and a life full of dreams realized. May you keep smiling that beautiful, childish smile, and find all the happiness you deserve. Happy Birthday, Palli. ❤️"
      ]
    }
  ];

  // Monitor scroll position to update active chapter and synth triggers
  useEffect(() => {
    const handleScroll = () => {
      const container = containerRef.current;
      if (!container) return;

      const scrollPos = window.scrollY + window.innerHeight / 2;
      const elements = container.getElementsByClassName('story-panel');

      for (let i = 0; i < elements.length; i++) {
        const el = elements[i] as HTMLElement;
        const top = el.offsetTop;
        const bottom = top + el.offsetHeight;

        if (scrollPos >= top && scrollPos <= bottom) {
          if (activeChapterIdx !== i) {
            setActiveChapterIdx(i);
            // Trigger audio sweep
            const synth = getSynth();
            synth.setChapterMood(chapters[i].mood);
            
            if (chapters[i].mood === 'nostalgia') {
              synth.playChordNostalgia();
            } else if (chapters[i].mood === 'drama') {
              synth.playChordDrama();
            } else if (chapters[i].mood === 'funny') {
              synth.playFunnyBoing();
            } else if (chapters[i].mood === 'reveal') {
              synth.playCelebrationChimes();
            }
          }
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeChapterIdx]);

  // Lanterns and Fireworks Canvas Emitter
  useEffect(() => {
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

    class Firework {
      x: number = Math.random() * width;
      y: number = height;
      targetY: number = Math.random() * (height * 0.4) + 100;
      speed: number = Math.random() * 3 + 3;
      color: string = `hsl(${Math.random() * 360}, 100%, 65%)`;

      update() {
        this.y -= this.speed;
        if (this.y <= this.targetY) {
          const count = 30;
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
        ctx.fill();
      }
    }

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      color: string;
      alpha: number = 1.0;
      decay: number = Math.random() * 0.012 + 0.012;

      constructor(x: number, y: number, color: string) {
        this.x = x;
        this.y = y;
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 3 + 0.5;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;
        this.color = color;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vy += 0.03;
        this.alpha -= this.decay;
        return this.alpha > 0;
      }

      draw() {
        if (!ctx) return;
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 1.2, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
        ctx.restore();
      }
    }

    class Lantern {
      x: number = Math.random() * width;
      y: number = height + 20;
      speed: number = Math.random() * 0.4 + 0.25;
      size: number = Math.random() * 4 + 2;

      update() {
        this.y -= this.speed;
        this.x += Math.sin(this.y / 50) * 0.12;
        return this.y > -50;
      }

      draw() {
        if (!ctx) return;
        ctx.save();
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        const glow = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size * 2.5);
        glow.addColorStop(0, 'rgba(253, 186, 116, 0.85)');
        glow.addColorStop(0.5, 'rgba(239, 68, 68, 0.35)');
        glow.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = glow;
        ctx.fill();
        ctx.restore();
      }
    }

    const animate = () => {
      ctx.fillStyle = 'rgba(10, 10, 10, 0.08)'; // Dark trail
      ctx.fillRect(0, 0, width, height);

      // Trigger densities based on active chapter mood
      const activeMood = chapters[activeChapterIdx]?.mood;

      if (activeMood === 'reveal') {
        if (Math.random() < 0.04) fireworks.push(new Firework());
        if (Math.random() < 0.02) lanterns.push(new Lantern());
      } else if (activeMood === 'nostalgia') {
        if (Math.random() < 0.006) lanterns.push(new Lantern());
      }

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
  }, [activeChapterIdx]);

  const toggleMute = () => {
    setIsMuted(!isMuted);
    getSynth().setMute(!isMuted);
  };

  // Background gradient map corresponding to active mood
  const moodGradientMap = {
    nostalgia: 'from-zinc-950 via-amber-950/10 to-zinc-950',
    drama: 'from-zinc-950 via-rose-950/15 to-zinc-950',
    funny: 'from-zinc-950 via-purple-950/10 to-zinc-950',
    capcut: 'from-zinc-950 via-zinc-900/10 to-zinc-950',
    reveal: 'from-black via-red-950/20 to-black'
  };

  const activeMood = chapters[activeChapterIdx]?.mood || 'nostalgia';

  return (
    <section 
      ref={containerRef}
      className={`relative min-h-[600vh] transition-colors duration-1000 bg-gradient-to-b ${moodGradientMap[activeMood]} border-t border-zinc-900`}
    >
      {/* Canvas overlay disabled to clean up visuals */}

      {/* Floating Control buttons */}
      <div className="fixed top-20 right-6 z-30 flex items-center gap-3">
        <button
          onClick={toggleMute}
          className="p-2.5 bg-zinc-900/80 backdrop-blur border border-zinc-800 rounded-full text-zinc-300 hover:text-white transition-all cursor-pointer shadow-lg"
          title="Toggle Background Music"
        >
          {isMuted ? <VolumeX className="w-4.5 h-4.5 text-red-500" /> : <Volume2 className="w-4.5 h-4.5" />}
        </button>
      </div>


      {/* Narrative Panels */}
      <div className="max-w-4xl mx-auto px-6 relative z-10 flex flex-col">
        
        {/* Intro Tag */}
        <div className="h-[100vh] flex flex-col justify-center items-center text-center select-none font-sans">
          <span className="text-[10px] font-mono tracking-widest text-red-500 font-bold uppercase mb-3 flex items-center gap-1.5 bg-red-950/30 px-3 py-1 rounded-full border border-red-900/10">
            <Heart className="w-3.5 h-3.5 fill-current animate-pulse text-red-500" />
            THE GRAND FINALE
          </span>
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-white">
            The Story of Us
          </h2>
          <p className="text-zinc-400 text-xs md:text-sm max-w-sm mt-3 font-light leading-relaxed">
            Scroll down slowly. Below lies the collection of text memories, unspoken words, and the final wish.
          </p>
          <motion.div 
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="mt-10 text-zinc-500"
          >
            <ChevronDown className="w-6 h-6" />
          </motion.div>
        </div>

        {/* Chapters loop */}
        {chapters.map((ch, idx) => {
          const isActive = idx === activeChapterIdx;
          
          return (
            <div 
              key={ch.id} 
              className="story-panel min-h-[90vh] md:min-h-screen py-16 flex flex-col justify-center items-center font-sans border-b border-zinc-900/40 last:border-b-0"
            >
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ margin: "-20%" }}
                transition={{ duration: 0.8 }}
                className="max-w-2xl w-full p-8 md:p-12 rounded-2xl bg-zinc-950/75 backdrop-blur-sm border border-zinc-900/60 shadow-2xl flex flex-col gap-6"
              >
                {/* Meta details */}
                <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 font-bold tracking-wider pb-3 border-b border-zinc-900 select-none">
                  <span>{ch.episodeCode} // {ch.date.toUpperCase()}</span>
                  <span className="text-red-500 uppercase">{ch.mood} chord active</span>
                </div>

                {/* Chapter Title */}
                <h3 className="text-2xl md:text-3xl font-black uppercase text-white tracking-tight flex items-center gap-2">
                  {ch.title}
                </h3>

                {/* Chapter text blocks */}
                <div className="flex flex-col gap-5 text-zinc-300 text-sm md:text-base leading-relaxed font-light font-serif italic text-left">
                  {ch.text.map((p, pIdx) => (
                    <p key={pIdx} className="first-letter:text-2xl first-letter:font-sans first-letter:font-bold first-letter:text-red-500">
                      {p}
                    </p>
                  ))}
                </div>

                {/* Finale Letter Celebration Notice */}
                {ch.mood === 'reveal' && (
                  <div className="mt-4 p-4 bg-red-950/25 border border-red-900/30 rounded-xl text-center flex flex-col items-center gap-2">
                    <Award className="w-6 h-6 text-red-500 fill-red-500/10 animate-bounce" />
                    <span className="text-[10px] font-mono text-red-400 font-bold uppercase">
                      Surprise Active // Happy Birthday, Palli!
                    </span>
                  </div>
                )}
              </motion.div>
            </div>
          );
        })}

      </div>
    </section>
  );
}
