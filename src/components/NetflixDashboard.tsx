'use client';

import React, { useState, useEffect } from 'react';
import { Play, Info, Search, Bell, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import CinematicModal from './CinematicModal';
import { getSynth } from '@/utils/audioSynth';

interface NetflixDashboardProps {
  manifest: any;
}

export default function NetflixDashboard({ manifest }: NetflixDashboardProps) {
  const [selectedEpisode, setSelectedEpisode] = useState<any | null>(null);

  // Stop background music and restart drone on mount
  useEffect(() => {
    const synth = getSynth();
    synth.stopAll();
    synth.startAmbientLoop();
    synth.setChapterMood('signal');
  }, []);

  // 16 Episodes mapped directly from the structured folders & Untitled document.md
  // The text is written in a deeply emotional 3rd person perspective talking directly to her.
  const episodes = [
    {
      id: 0,
      title: "Prologue: The Childish Spark",
      episodeCode: "S1:E0",
      category: "The SJEC Chronicles",
      summary: "Before the college benches and midnight chats, there was a girl born in BC Road on June 18, 2002. Childish, playful, and carrying a quiet maturity—this is where your story begins.",
      folder: "her childhood",
      sound: "nostalgia" as const,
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
      category: "The SJEC Chronicles",
      summary: "In February 2024, a new MCA chapter began at St. Joseph Engineering College. You sat in the fourth row, and I sat in the fifth. Neither of us knew those two benches would define so many memories.",
      folder: "our gang",
      sound: "nostalgia" as const,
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
      category: "The SJEC Chronicles",
      summary: "It was late at night when the fest ended. Out of everyone around, you trusted me enough to ask for a ride to Padil on my bike. A simple request, but to me, it meant the world.",
      folder: "me and her",
      sound: "drama" as const,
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
      category: "The SJEC Chronicles",
      summary: "Teasing, pulling each other's hair, and making silly faces. A collection of your most playful, funny, and adorable moments that kept me smiling.",
      folder: "her funny pics",
      sound: "funny" as const,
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
      category: "The SJEC Chronicles",
      summary: "Teasing in class turned into late-night WhatsApp conversations lasting until 2 AM or 4 AM. Competing over exams and sharing heartbreaks brought our lives closer together.",
      folder: "me and her",
      sound: "nostalgia" as const,
      text: [
        "Soon, the classroom teasing wasn't enough. Our conversations spilled over to WhatsApp, stretching until midnight, then 2 AM, and sometimes until the sky turned blue at 4 AM.",
        "We shared exam worries, competed over marks, and teased each other relentlessly. If I scored higher, you claimed I cheated; if you scored higher, I proudly took the loss.",
        "But then our conversations went deeper. You shared your past relationship, the heartbreak you had survived, and the pain of family and caste differences. As you spoke, I realized how much I trusted you, and how much my heart had started choosing you.",
        "Whenever we had a misunderstanding and stopped talking, my world became quiet and empty. It was then I realized your presence was no longer just a choice—it was a part of my everyday life."
      ]
    },
    {
      id: 5,
      title: "Circles of Change",
      episodeCode: "S1:E6",
      category: "The SJEC Chronicles",
      summary: "The second year of MCA brought changes to your friend circle. Balancing different groups was difficult, but a smaller circle emerged, creating some of our happiest college memories.",
      folder: "our gang",
      sound: "funny" as const,
      text: [
        "In the second year of MCA, the circles began to split. Nithesh and Bhooshan moved toward another group, placing me in a painful position, trying to balance my time.",
        "I never wanted you to feel ignored. I wanted to sit with you, to laugh with you, even when the misunderstandings in the group made it difficult.",
        "But we carved out our own little sanctuary. Eating at restaurants, planning small outings, and sharing secrets outside the college walls—those became some of the happiest days of my life."
      ]
    },
    {
      id: 50,
      title: "The Unspoken Truth",
      episodeCode: "S1:E5",
      category: "The SJEC Chronicles",
      summary: "A secret I never told you. I had feelings for you from the start, but tried to move on through a crush on our mutual friend. When that door closed, I finally understood—my heart had already chosen you.",
      folder: "me and her",
      sound: "drama" as const,
      text: [
        "The truth is, I had started developing feelings for you almost from the beginning. But since you had recently gone through a difficult breakup, I never wanted to burden you with my feelings or make things more complicated for you.",
        "At the same time, I had a genuine crush on one of our mutual friends. I told you about it, and you were genuinely happy for me. You even offered to help find out if she was available.",
        "When you told me she was already committed, I felt a quiet relief I couldn't explain. That was the moment I understood something I had been avoiding—no matter how much I tried to convince myself otherwise, my heart had already chosen you."
      ]
    },
    {
      id: 6,
      title: "Splash & Saree (Karinja)",
      episodeCode: "S2:E1",
      category: "Trips & Shared Journeys",
      summary: "A day of pure fun at Vismaya Water Park and a trip to Karinja Temple. Seeing you in a saree for the first time left a lasting impression on me that I never forgot.",
      folder: "her single good pics",
      sound: "nostalgia" as const,
      text: [
        "There was that escape to Vismaya Water Park, where the assignments and exams faded into pure, splashing laughter. We were all just kids again, chasing the sun.",
        "But nothing prepared me for Karinja Temple. That was the first day you wore a saree in front of the group.",
        "You looked beautiful, Palli. I stood there, unable to find the right words, my heart beating a little faster as I took photos of you standing against the temple steps. I was so happy just to be the one holding the camera."
      ]
    },
    {
      id: 7,
      title: "The Munnar Bus",
      episodeCode: "S2:E2",
      category: "Trips & Shared Journeys",
      summary: "A college trip to Munnar. A minor misunderstanding over saved seats and a declined photo hurt me at the moment, but was later sorted out, leaving only laughter behind.",
      folder: "our gang",
      sound: "drama" as const,
      text: [
        "Then came the industrial visit to Munnar. I had promised to save seats for you on the bus, but another group took them. I felt a heavy guilt, believing I had disappointed you.",
        "During that trip, I gathered the courage to ask you for a photo together—just the two of us. When you declined in front of everyone, it cut me deep. I quietly wondered if I was overstepping.",
        "But later, we spoke, the air cleared, and we took that photo together. Today, when I look at it, the initial sting is gone—only the warmth of your smile remains."
      ]
    },
    {
      id: 8,
      title: "The Journey to Mysore",
      episodeCode: "S2:E3",
      category: "Trips & Shared Journeys",
      summary: "Travelling together by KSRTC bus to Mysore for your Infosys training. A booking mistake separated our seats, but passenger exits allowed us to share hours of stories.",
      folder: "her reels",
      sound: "nostalgia" as const,
      text: [
        "You were selected by Infosys for training in Mysore. You asked me to accompany you on the journey, and it made me incredibly happy.",
        "I took leave from work, bought chocolates, and carefully chose a flower bouquet, dreaming of a perfect trip.",
        "A booking error separated our seats at first, and I felt a quiet disappointment. But as the bus emptied, we sat together. For hours, we talked, laughed, and shared stories. Those hours on that KSRTC bus were absolute heaven to me."
      ]
    },
    {
      id: 9,
      title: "The Smartwatch",
      episodeCode: "S3:E1",
      category: "Heartbeats & Rejections",
      summary: "For your birthday, I spent a month wrapping a smartwatch. But when given, you politely declined. Later that evening in Padil, I confessed my love, and you promised to remain friends.",
      folder: "me and her",
      sound: "drama" as const,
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
      category: "Heartbeats & Rejections",
      summary: "For my birthday, you surprised me in college before others arrived and gifted me a shirt. It became one of my most proudly worn profile pictures.",
      folder: "me and her ai generated image",
      sound: "nostalgia" as const,
      text: [
        "A few months later, it was my birthday. You called me early in the morning, asking to meet in college before the crowds arrived.",
        "You surprised me with a shirt. It wasn't about the cost—it was the fact that your hands had chosen it for me. I wore it like a badge of honor.",
        "I set it as my profile picture, posted it on Instagram, and wore it whenever I wanted to feel close to you. It became my absolute favorite."
      ]
    },
    {
      id: 11,
      title: "Infosys Mysore Campus",
      episodeCode: "S3:E3",
      category: "Heartbeats & Rejections",
      summary: "Outside the Infosys campus gate, you refused my chocolates and bouquet. A tense conversation followed, and I made the long, difficult return journey with the bouquet still in hand.",
      folder: "root",
      sound: "drama" as const,
      text: [
        "After lunch in Mysore, we arrived at the Infosys campus. There, I tried to give you the chocolates and the bouquet I had carried all the way from Mangalore.",
        "Once again, you refused. The smartwatch memory rushed back, and in my frustration, I asked why you couldn't accept my tokens of love when I accepted yours. The conversation grew tense, and you asked me to return your gifts too.",
        "You walked through the gates into your new life, and I sat outside alone on the curb, before taking the long, silent journey back to Mangalore. Carrying that bouquet home was the heaviest ride of my life."
      ]
    },
    {
      id: 12,
      title: "The Farewell Photo",
      episodeCode: "S4:E1",
      category: "Letters & Birthday Wishes",
      summary: "The final day of college. Once again, you wore a saree. A simple photograph at the end of the day quietly ended our disagreement, marking the end of our college era.",
      folder: "our gang",
      sound: "nostalgia" as const,
      text: [
        "The final day of college arrived. Our farewell. You wore a beautiful saree, but a small misunderstanding kept us from speaking much.",
        "As the event ended, I asked you for one last photo. You smiled and agreed. That single picture quietly washed away the silence.",
        "But as I reached home, the emptiness set in. The classrooms, the benches, the late-night study chats—they were suddenly gone. I sat in the quiet, not knowing when I would see you again."
      ]
    },
    {
      id: 51,
      title: "Life After College",
      episodeCode: "S4:E1",
      category: "Letters & Birthday Wishes",
      summary: "After college, we planned to move to Bangalore together. Though we ended up in the same city, our schedules kept us apart. Eventually, I returned to Mangalore as a Flutter developer.",
      folder: "me and her",
      sound: "nostalgia" as const,
      text: [
        "Even after college ended, we never completely lost contact. We continued talking through WhatsApp, although life slowly became busier for both of us.",
        "We had planned to move to Bangalore together. You would stay with your brother, and I would find a place nearby. Although we ended up in the same city, our schedules kept us apart—we never once had the chance to meet.",
        "Eventually, I returned to Mangalore after receiving an opportunity to work as a Flutter developer. You stayed in Bangalore, helping with your brother's child while preparing for your career. Distance slowly changed our routine—we still talked, but not as often as before."
      ]
    },
    {
      id: 52,
      title: "Graduation Day",
      episodeCode: "S4:E2",
      category: "Letters & Birthday Wishes",
      summary: "Months later, our graduation ceremony brought us together again. Despite another misunderstanding, a single photograph once again became the bridge that reconnected us.",
      folder: "our gang",
      sound: "nostalgia" as const,
      text: [
        "Months later, our graduation ceremony brought us together again. At that time, we weren't talking because of another small misunderstanding.",
        "Even so, after the ceremony ended, I asked you if we could take a photo together. You smiled and agreed.",
        "Just like many times before, a simple photograph became the reason we started talking again. It reminded me that no matter how many disagreements we had, our friendship always found its way back."
      ]
    },
    {
      id: 53,
      title: "Telling You Again",
      episodeCode: "S4:E3",
      category: "Heartbeats & Rejections",
      summary: "I told you again that I missed you deeply and wanted you to be a part of my life forever. You listened, but the answer remained the same—friends.",
      folder: "me and her",
      sound: "drama" as const,
      text: [
        "As time passed, I realized my feelings had never changed. One day, I honestly told you that I missed you deeply and still wanted you to be a part of my life forever.",
        "You listened patiently. For a brief moment, I felt hopeful—I thought perhaps you were beginning to see things differently.",
        "But the following day, you explained that you still wanted us to remain friends. You appreciated me, cared about me, and trusted me, but you couldn't see me as a life partner. Although it hurt, I respected your honesty."
      ]
    },
    {
      id: 54,
      title: "A Special Trip Together",
      episodeCode: "S4:E4",
      category: "Trips & Shared Journeys",
      summary: "I took you to my hometown. We watched a movie, explored Bekal Fort, and spent the entire day together. You gave me a dog-shaped keychain—a simple gift I treasured deeply.",
      folder: "me and her",
      sound: "nostalgia" as const,
      text: [
        "Some time later, I asked if we could meet. At first you weren't sure, but eventually you agreed. That day became one of the happiest days of my life.",
        "I took you to my hometown. We watched a movie together, visited a restaurant, explored Bekal Fort, and spent the entire day talking and laughing.",
        "Before returning, you gave me a small dog-shaped keychain. It was a simple gift, but I treasured it because it came from you. That day, I told you once more that I was willing to wait—and you gently reminded me that we would always remain best friends."
      ]
    },
    {
      id: 13,
      title: "Chasing Beats (CapCut)",
      episodeCode: "S4:E3",
      category: "Letters & Birthday Wishes",
      summary: "A fast-cut velocity reels montage capturing your energy, your laughs, and the bright spark you carry in every video.",
      folder: "her reels",
      sound: "capcut" as const,
      isCapCut: true,
      text: [
        "A fast-paced velocity reels montage of you. Capturing every spark, every dynamic moment, and every beat of the music synced with your smile."
      ]
    },
    {
      id: 14,
      title: "Reflections",
      episodeCode: "S4:E4",
      category: "Letters & Birthday Wishes",
      summary: "Today, you've begun a new career at Infosys, and I am genuinely proud of you. This story is not for guilt, but simply a collection of memories that made my college life unforgettable.",
      folder: "me and her",
      sound: "drama" as const,
      text: [
        "You completed your training and started your career at Infosys. I returned to Mangalore, working as a Flutter developer, genuinely proud of every single step you take.",
        "Distance and busy schedules have slowed our conversations. Missed chats sometimes turn into small arguments, but they always fade.",
        "Because no matter the distance, every notification from you still brings a genuine smile to my face. You are still the first person I want to tell about my day."
      ]
    },
    {
      id: 15,
      title: "Happy Birthday, Palli ❤️",
      episodeCode: "S4:E5",
      category: "Letters & Birthday Wishes",
      summary: "Thank you for every memory, every smile, every late-night conversation, every trip, and every moment we shared. Happy Birthday, Palli.",
      folder: "her overall short video",
      sound: "reveal" as const,
      isFinale: true,
      text: [
        "Happy Birthday, Palli. This story, these memories, this entire website—they aren't here to make you feel guilty, or to ask you for another chance, or to make you change your mind.",
        "It is simply a collection of moments that changed my life, a testament to the fact that you were the most beautiful chapter of my college years.",
        "On your birthday, I wish you endless success, health, and a life full of dreams realized. May you keep smiling that beautiful, childish smile, and find all the happiness you deserve. Happy Birthday, Palli. ❤️"
      ]
    }
  ];

  // Group episodes by category
  const categories = ["The SJEC Chronicles", "Trips & Shared Journeys", "Heartbeats & Rejections", "Letters & Birthday Wishes"];

  // Billboard video (WhatsApp Video 2026-06-17 at 2.01.39 AM.mp4)
  const billboardVideo = manifest?.['her overall short video']?.videos?.[0] || { path: 'https://res.cloudinary.com/dyni5v6kd/video/upload/v1781718456/pallaflix/her%20overall%20short%20video/WhatsApp_Video_2026-06-17_at_2.01.mp4' };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-red-600 selection:text-white">
      {/* Navigation Header - Fixed & Compact */}
      <header className="w-full fixed top-0 z-40 bg-gradient-to-b from-black via-black/80 to-transparent px-6 md:px-12 py-4 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <span className="text-2xl font-black tracking-tighter text-red-650 font-sans select-none animate-pulse">PALLIFLIX</span>
          <nav className="hidden md:flex items-center gap-6 text-[11px] text-zinc-300 font-semibold tracking-wider uppercase font-sans">
            <span className="text-white cursor-pointer hover:text-red-500 transition-colors">Home</span>
            <span className="hover:text-white cursor-pointer transition-colors">Chronicles</span>
            <span className="hover:text-white cursor-pointer transition-colors">Journeys</span>
            <span className="hover:text-white cursor-pointer transition-colors">Secrets</span>
          </nav>
        </div>
        <div className="flex items-center gap-5 text-zinc-300">
          <Search className="w-4.5 h-4.5 cursor-pointer hover:text-white transition-colors" />
          <Bell className="w-4.5 h-4.5 cursor-pointer hover:text-white transition-colors" />
          <div className="w-7 h-7 rounded-md bg-red-600 flex items-center justify-center text-white text-[11px] font-black cursor-pointer shadow-md select-none">
            P
          </div>
        </div>
      </header>

      {/* Billboard Hero Section - Space Optimized (60vh instead of 82vh) */}
      <div className="relative w-full h-[50vh] md:h-[60vh] bg-black flex items-end">
        <div className="absolute inset-0 z-0">
          <video
            src={billboardVideo.path}
            className="w-full h-full object-cover brightness-[0.5] saturate-[0.75]"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-black/40" />
        </div>

        <div className="max-w-2xl z-10 px-6 md:px-12 pb-10 md:pb-12 flex flex-col gap-3.5 items-start font-sans">
          <span className="text-[10px] font-mono font-bold tracking-widest text-red-500 flex items-center gap-1.5 bg-red-950/45 px-2 py-0.5 rounded border border-red-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
            99% MATCH // THE EMOTIONAL SERIES
          </span>
          <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-white drop-shadow-md">
            THE STORY OF YOU
          </h1>
          <p className="text-zinc-300 text-xs md:text-sm leading-relaxed max-w-lg drop-shadow-sm font-light">
            Every ordinary moment we shared became a scene from a movie. Relive the St. Joseph college days, the rejections, and the friendship that survived it all.
          </p>
          <div className="flex items-center gap-3 mt-1">
            <button
              onClick={() => setSelectedEpisode(episodes[1])}
              className="px-5 py-2 bg-white text-black hover:bg-zinc-200 font-bold rounded-md flex items-center gap-2 text-xs uppercase transition-all active:scale-95 cursor-pointer shadow-lg"
            >
              <Play className="w-3.5 h-3.5 fill-current" /> Play Episode 1
            </button>
            <button
              onClick={() => setSelectedEpisode(episodes[episodes.length - 1])}
              className="px-5 py-2 bg-zinc-800/80 hover:bg-zinc-700/80 border border-zinc-700 text-white font-bold rounded-md flex items-center gap-2 text-xs uppercase transition-all active:scale-95 cursor-pointer shadow-lg"
            >
              <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500/10" /> Read Finale
            </button>
          </div>
        </div>
      </div>

      {/* Row categories - Tighter Spacing */}
      <div className="relative z-10 px-6 md:px-12 pb-20 -mt-10 md:-mt-12 flex flex-col gap-8 overflow-hidden">
        {categories.map((category, catIdx) => {
          const rowEpisodes = episodes.filter(ep => ep.category === category);

          return (
            <div key={catIdx} className="flex flex-col gap-2">
              <h2 className="text-sm md:text-base font-bold tracking-wider text-zinc-350 uppercase font-sans pl-1">
                {category}
              </h2>

              {/* Cards rack */}
              <div
                className="flex gap-4 overflow-x-auto py-2 scrollbar-none snap-x snap-mandatory"
                style={{ scrollbarWidth: 'none' }}
              >
                {rowEpisodes.map((item, itemIdx) => {
                  // Grab first image from this episode's folder for card cover
                  const firstImg = manifest?.[item.folder]?.images?.[0]?.path || 'https://res.cloudinary.com/dyni5v6kd/image/upload/v1781717158/pallaflix/me%20and%20her/5a824ee6a272748653309f8378ad5762_1.avif';

                  return (
                    <motion.div
                      key={itemIdx}
                      whileHover={{ scale: 1.04, y: -2 }}
                      onClick={() => setSelectedEpisode(item)}
                      className="min-w-[150px] md:min-w-[230px] aspect-video bg-zinc-900 border border-zinc-850 rounded-lg overflow-hidden shadow-lg snap-start flex-shrink-0 cursor-pointer relative group transition-all duration-300 hover:shadow-red-950/20 hover:border-red-900/30"
                    >
                      <div className="w-full h-full relative">
                        <img
                          src={firstImg}
                          alt=""
                          className="w-full h-full object-cover filter saturate-[0.8] brightness-[0.85] transition-all duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                        {/* Play button overlay on hover */}
                        <div className="absolute inset-0 bg-black/45 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20 duration-300">
                          <div className="w-10 h-10 rounded-full bg-red-650 flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 transition-transform duration-300">
                            <Play className="w-4 h-4 text-white fill-white ml-0.5" />
                          </div>
                        </div>

                        {/* Title Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent flex flex-col justify-end p-2.5 z-10">
                          <span className="text-[7.5px] font-mono tracking-widest text-red-500 font-bold uppercase mb-0.5">
                            {item.episodeCode}
                          </span>
                          <span className="text-[10px] md:text-[11px] font-bold text-white tracking-wide truncate max-w-[140px] md:max-w-[210px] font-sans">
                            {item.title}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          );
        })}

        {/* Special Climax Climax Card: Letter to Pallavi */}
        <div className="mt-10 border-t border-zinc-900 pt-10 flex flex-col items-center">
          <div className="max-w-4xl w-full bg-gradient-to-r from-red-950/20 via-zinc-950 to-red-950/20 border border-red-950/40 rounded-xl p-6 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl relative overflow-hidden group">
            {/* Floating background glowing spots */}
            <div className="absolute -right-24 -top-24 w-48 h-48 rounded-full bg-red-650/10 blur-3xl pointer-events-none group-hover:scale-125 transition-transform duration-700" />
            <div className="absolute -left-24 -bottom-24 w-48 h-48 rounded-full bg-red-900/10 blur-3xl pointer-events-none" />

            <div className="flex flex-col gap-3.5 text-center md:text-left z-10 max-w-2xl font-sans">
              <span className="text-[10px] font-mono font-bold tracking-widest text-red-500 flex items-center gap-2 justify-center md:justify-start">
                <Heart className="w-3.5 h-3.5 fill-current animate-pulse text-red-500" />
                THE ULTIMATE CHAPTER // CINEMATIC SURPRISE
              </span>
              <h2 className="text-2xl md:text-3xl font-black uppercase text-white tracking-tighter">
                What He Truly Wants You To Know, Palli.
              </h2>
              <p className="text-zinc-400 text-xs md:text-sm leading-relaxed font-light">
                This isn't to make you feel guilty, or to ask you for another chance. It is a quiet collection of raw feelings, gratitude, and a birthday wish from the deepest corners of his heart. Written directly for you.
              </p>
            </div>
            <div className="shrink-0 z-10">
              <button
                onClick={() => setSelectedEpisode(episodes[episodes.length - 1])}
                className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg flex items-center gap-2.5 uppercase transition-all duration-300 transform hover:scale-105 active:scale-95 cursor-pointer shadow-lg shadow-red-900/30 font-mono tracking-wider text-xs"
              >
                <Play className="w-3.5 h-3.5 fill-white" /> Open Cinematic Letter
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Cinematic fullscreen Modal viewer overlay */}
      <AnimatePresence>
        {selectedEpisode && (
          <CinematicModal
            episode={selectedEpisode}
            manifest={manifest}
            onClose={() => setSelectedEpisode(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
