import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';

import video1 from '../assets/videos/video_1.mp4';
import video2 from '../assets/videos/video_2.mp4';
import video3 from '../assets/videos/video_3.mp4';
import video4 from '../assets/videos/video_4.mp4';
import video5 from '../assets/videos/video_5.mp4';
import video6 from '../assets/videos/video_6.mp4';
import video7 from '../assets/videos/video_7.mp4';
import video8 from '../assets/videos/video_8.mp4';
import video9 from '../assets/videos/video_9.mp4';
import video10 from '../assets/videos/video_10.mp4';
import video11 from '../assets/videos/video_11.mp4';

export default function AppMockup({ onEnrollClick }) {
  const [mutedMap, setMutedMap] = useState({});
  const [pausedMap, setPausedMap] = useState({});
  const videoRefs = useRef({});

  const clientResults = [
    {
      id: 'v1',
      videoSrc: video1,
      author: {
        initials: 'RM',
        avatarBg: 'bg-[#5B21B6] text-white',
        name: 'Karthik Ramesh',
        role: 'CEO • Digital Creator'
      },
      isPurplePlay: false
    },
    {
      id: 'v2',
      videoSrc: video2,
      author: {
        initials: 'KM',
        avatarBg: 'bg-[#0D9488] text-white',
        name: 'Kasthuri Ruskin',
        role: 'CEO • Parenting Expert'
      },
      isPurplePlay: false
    },
    {
      id: 'v3',
      videoSrc: video3,
      author: {
        initials: 'KA',
        avatarBg: 'bg-[#D97706] text-white',
        name: 'K J Kanchana',
        role: 'CEO • Athvaitha'
      },
      isPurplePlay: false
    },
    {
      id: 'v4',
      videoSrc: video4,
      author: {
        initials: 'L',
        avatarBg: 'bg-[#334155] text-white',
        name: 'Loganand',
        role: 'Mr.India • Model'
      },
      isPurplePlay: true
    },
    {
      id: 'v6',
      videoSrc: video6,
      author: {
        initials: 'AP',
        avatarBg: 'bg-[#2563EB] text-white',
        name: 'Anbudan Priya',
        role: 'Founder • Jamuorganics.com'
      },
      isPurplePlay: false
    },
    {
      id: 'v7',
      videoSrc: video7,
      author: {
        initials: 'P',
        avatarBg: 'bg-[#059669] text-white',
        name: 'Prakash',
        role: 'Fitness Coach & Transformation Expert'
      },
      isPurplePlay: false
    },
    {
      id: 'v8',
      videoSrc: video8,
      author: {
        initials: 'MB',
        avatarBg: 'bg-[#EA580C] text-white',
        name: 'Mr.Benz',
        role: 'Enterprise Consultant'
      },
      isPurplePlay: false
    },
    {
      id: 'v9',
      videoSrc: video9,
      author: {
        initials: 'AA',
        avatarBg: 'bg-[#9333EA] text-white',
        name: 'Arun Anbu',
        role: 'CA Arun Anbu'
      },
      isPurplePlay: false
    },
    {
      id: 'v10',
      videoSrc: video10,
      author: {
        initials: 'V',
        avatarBg: 'bg-[#0284C7] text-white',
        name: 'Vibhooshana',
        role: 'Art workshops & classes'
      },
      isPurplePlay: false
    },
    {
      id: 'v11',
      videoSrc: video11,
      author: {
        initials: 'M',
        avatarBg: 'bg-[#4F46E5] text-white',
        name: 'Muthiah',
        role: 'Entrepreneur'
      },
      isPurplePlay: false
    }
  ];

  // High-performance IntersectionObserver:
  // Only play the ~4-5 videos currently visible in viewport + 100px buffer.
  // Pause any video that scrolls out of view to free 80%+ GPU/CPU decode resources.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;
          const key = video.getAttribute('data-uniquekey');
          if (entry.isIntersecting) {
            // Only play if not manually paused by user
            if (!pausedMap[key]) {
              video.play().catch(() => {});
            }
          } else {
            // Offscreen: pause immediately to prevent CPU/GPU decoding lag
            if (!video.paused) {
              video.pause();
            }
          }
        });
      },
      {
        root: null,
        rootMargin: '120px 0px 120px 0px',
        threshold: 0.05
      }
    );

    const elements = Object.values(videoRefs.current).filter(Boolean);
    elements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
    };
  }, [pausedMap]);

  const handleTogglePlay = (uniqueKey) => {
    const currentVideo = videoRefs.current[uniqueKey];
    if (!currentVideo) return;

    if (currentVideo.paused) {
      currentVideo.play().catch(() => {});
      setPausedMap(prev => ({ ...prev, [uniqueKey]: false }));
    } else {
      currentVideo.pause();
      setPausedMap(prev => ({ ...prev, [uniqueKey]: true }));
    }
  };

  const handleToggleMute = (e, uniqueKey) => {
    e.stopPropagation();
    const currentVideo = videoRefs.current[uniqueKey];
    if (!currentVideo) return;

    const nextMuted = !currentVideo.muted;

    // If unmuting this video, mute all other videos so only one audio stream plays
    if (!nextMuted) {
      Object.entries(videoRefs.current).forEach(([k, v]) => {
        if (v && k !== uniqueKey) {
          v.muted = true;
        }
      });
      setMutedMap({ [uniqueKey]: false });
    } else {
      setMutedMap(prev => ({ ...prev, [uniqueKey]: true }));
    }

    currentVideo.muted = nextMuted;
  };

  // Render a video card item
  const renderCard = (card, prefix) => {
    const uniqueKey = `${prefix}-${card.id}`;
    const isMuted = mutedMap[uniqueKey] ?? true;
    const isPaused = pausedMap[uniqueKey] ?? false;

    return (
      <div
        key={uniqueKey}
        onClick={() => handleTogglePlay(uniqueKey)}
        className="video-card-isolate w-[270px] sm:w-[290px] h-[490px] sm:h-[510px] flex-shrink-0 rounded-[28px] overflow-hidden relative flex flex-col justify-between p-5 bg-[#0C0E15] border border-white/10 shadow-2xl group hover:border-white/25 transition-all duration-300 cursor-pointer select-none"
      >
        {/* Background Video with metadata preload and performance attributes */}
        <video
          ref={(el) => (videoRefs.current[uniqueKey] = el)}
          data-uniquekey={uniqueKey}
          src={card.videoSrc}
          className="absolute inset-0 w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          muted={isMuted}
          loop
          playsInline
          preload="metadata"
          disablePictureInPicture
          disableRemotePlayback
        />

        {/* Ambient Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/40 z-10 pointer-events-none" />

        {/* Top Row: Volume Icon */}
        <div className="relative z-20 flex items-center justify-end">
          <button
            type="button"
            onClick={(e) => handleToggleMute(e, uniqueKey)}
            className={`w-8 h-8 rounded-full backdrop-blur-md flex items-center justify-center transition-all cursor-pointer border ${
              !isMuted 
                ? 'bg-[#5B21B6] text-white border-purple-400 shadow-md scale-105' 
                : 'bg-black/50 hover:bg-black/70 text-white/90 border-white/10'
            }`}
            title={isMuted ? 'Click to unmute sound' : 'Click to mute'}
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4 text-white/80" />
            ) : (
              <Volume2 className="w-4 h-4 text-[#A7F3D0]" />
            )}
          </button>
        </div>

        {/* Center Content: Play / Pause State Icon */}
        <div className="relative z-20 text-center my-auto">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleTogglePlay(uniqueKey);
            }}
            className={`w-14 h-14 mx-auto rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 cursor-pointer ${
              card.isPurplePlay 
                ? 'bg-[#5B21B6] hover:bg-[#4C1D95] text-white shadow-purple-900/50' 
                : 'bg-white/95 hover:bg-white text-neutral-900'
            } ${
              isPaused 
                ? 'opacity-100 scale-100' 
                : 'opacity-70 group-hover:opacity-100 group-hover:scale-105'
            }`}
            aria-label={isPaused ? 'Resume video' : 'Pause video'}
          >
            {isPaused ? (
              <Play className={`w-6 h-6 ml-1 ${card.isPurplePlay ? 'fill-white text-white' : 'fill-neutral-900 text-neutral-900'}`} />
            ) : (
              <Pause className={`w-6 h-6 ${card.isPurplePlay ? 'fill-white text-white' : 'fill-neutral-900 text-neutral-900'}`} />
            )}
          </button>
        </div>

        {/* Bottom Row: Author Details */}
        <div className="relative z-20">
          <div className="flex items-center gap-2.5 pt-3 border-t border-white/10 bg-black/40 -mx-2 px-2.5 py-1.5 rounded-xl backdrop-blur-xs">
            {/* <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs flex-shrink-0 shadow-xs ${card.author.avatarBg}`}>
              {card.author.initials}
            </div> */}
            <div className="min-w-0 flex-1">
              <div className="text-xs font-bold text-white truncate">{card.author.name}</div>
              <div className="text-[11px] text-neutral-300 truncate">{card.author.role}</div>
            </div>
          </div>
        </div>

      </div>
    );
  };

  return (
    <section id="results" className="pt-8 md:pt-12 pb-20 md:pb-24 bg-white relative border-t border-black/5 overflow-hidden">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#F3E8FF] border border-[#E9D5FF] text-[#7C3AED] text-xs font-bold uppercase tracking-wider mb-4 shadow-2xs">
            <span>VERIFIED CLIENT RESULTS</span>
          </div>

          {/* Master Headline */}
          <h2 className="font-headline font-black text-3xl sm:text-5xl md:text-6xl text-[#111418] tracking-tight leading-[1.12] mb-4">
            Attention that converts into{' '}
            <span className="font-serif-display italic font-normal text-3xl sm:text-5xl md:text-6xl text-[#5B21B6] block sm:inline">
              inbound deal flow.
            </span>
          </h2>

          {/* Subtitle */}
          <p className="text-[#64748B] text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-normal">
            We don't chase empty vanity views. Every script, hook, and visual frame is engineered to position you as the #1 choice before a prospect ever gets on a call.
          </p>

        </div>

      </div>

      {/* Infinite Right-to-Left Marquee Carousel (Videos 1 to 11) */}
      <div className="relative w-full overflow-hidden">
        {/* Side Soft Gradient Masks */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-12 sm:w-24 bg-gradient-to-r from-white via-white/80 to-transparent z-30" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-12 sm:w-24 bg-gradient-to-l from-white via-white/80 to-transparent z-30" />

        {/* Continuous conveyor track with GPU hardware acceleration */}
        <div className="animate-marquee-left flex gap-5 py-4 pl-4">
          {/* Primary Track (Videos 1 to 11) */}
          {clientResults.map((card) => renderCard(card, 'a'))}
          {/* Duplicate Track for Seamless Infinite Looping */}
          {clientResults.map((card) => renderCard(card, 'b'))}
        </div>
      </div>
    </section>
  );
}
