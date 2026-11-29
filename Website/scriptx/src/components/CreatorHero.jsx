import React, { useState } from 'react';
import { 
  ArrowRight, 
  Play, 
  MousePointer2
} from 'lucide-react';
import { motion } from 'framer-motion';
import scriptxLogo from '../assets/scriptx-logo.jpeg';
import img1 from '../assets/Img_1.png';
import img2 from '../assets/Img_2.png';
import img3 from '../assets/Img_3.png';
import img4 from '../assets/Img_4.png';

export default function CreatorHero({ onWatchVideo, onEnrollClick }) {
  const [isHoveredKnob, setIsHoveredKnob] = useState(false);

  return (
    <section id="hero" className="relative pt-24 pb-8 md:pt-32 md:pb-12 overflow-hidden bg-cross-grid">
      
      {/* Background radial atmosphere with brand violet & gold */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-gradient-to-b from-[#40108c]/12 via-[#f3c72b]/6 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 relative">
        
        {/* Floating UI Card 1: Organic Reach / Impressions (Top Left) */}
        <motion.div 
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="hidden lg:block absolute -top-4 left-0 w-64 z-10 rotate-[-3deg] hover:scale-105 transition-transform drop-shadow-xl"
        >
          {/* Animated Cursor Label: Founder */}
          <motion.div 
            animate={{ 
              x: [0, 8, -6, 0], 
              y: [0, -8, 5, 0] 
            }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-3 -left-4 flex items-center gap-1.5 z-20 pointer-events-none"
          >
            <MousePointer2 className="w-5 h-5 text-[#40108c] fill-[#40108c] drop-shadow-md" />
            <span className="px-2.5 py-0.5 rounded-full bg-[#40108c] text-[#f3c72b] border border-[#f3c72b]/30 text-[11px] font-semibold tracking-wide shadow-md whitespace-nowrap">
              Model
            </span>
          </motion.div>

          <img 
            src={img1} 
            alt="Organic Reach Impressions" 
            className="w-full h-auto rounded-2xl border border-black/5"
          />
        </motion.div>

        {/* Floating UI Card 2: Follower Growth (Top Right) */}
        <motion.div 
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="hidden lg:block absolute top-2 right-2 w-64 z-10 rotate-[2.5deg] hover:scale-105 transition-transform drop-shadow-xl"
        >
          {/* Animated Cursor Label: Founder */}
          <motion.div 
            animate={{ 
              x: [0, -10, 7, 0], 
              y: [0, 9, -6, 0] 
            }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
            className="absolute -top-3 -right-4 flex items-center gap-1.5 z-20 pointer-events-none"
          >
            <MousePointer2 className="w-5 h-5 text-[#40108c] fill-[#40108c] drop-shadow-md -scale-x-100" />
            <span className="px-2.5 py-0.5 rounded-full bg-[#40108c] text-[#f3c72b] border border-[#f3c72b]/30 text-[11px] font-semibold tracking-wide shadow-md whitespace-nowrap">
              Founder
            </span>
          </motion.div>

          <img 
            src={img2} 
            alt="Follower Growth Metric" 
            className="w-full h-auto rounded-2xl border border-black/5"
          />
        </motion.div>

        {/* Floating UI Card 3: Revenue Pipeline (Bottom Left) */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="hidden lg:block absolute bottom-8 left-4 w-60 z-10 rotate-[1.5deg] hover:scale-105 transition-transform drop-shadow-xl"
        >
          {/* Animated Cursor Label: Founder */}
          <motion.div 
            animate={{ 
              x: [0, 8, -5, 0], 
              y: [0, -7, 6, 0] 
            }}
            transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
            className="absolute -top-3 -left-4 flex items-center gap-1.5 z-20 pointer-events-none"
          >
            <MousePointer2 className="w-5 h-5 text-[#40108c] fill-[#40108c] drop-shadow-md" />
            <span className="px-2.5 py-0.5 rounded-full bg-[#40108c] text-[#f3c72b] border border-[#f3c72b]/30 text-[11px] font-semibold tracking-wide shadow-md whitespace-nowrap">
              Founder
            </span>
          </motion.div>

          <img 
            src={img3} 
            alt="Client Pipeline Revenue" 
            className="w-full h-auto rounded-2xl border border-black/5"
          />
        </motion.div>

        {/* Floating UI Card 4: Retention / Line Graph (Bottom Right) */}
        <motion.div 
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
          className="hidden lg:block absolute bottom-6 right-0 lg:-right-4 xl:-right-8 w-64 z-10 rotate-[-2deg] hover:scale-105 transition-transform drop-shadow-xl"
        >
          {/* Animated Cursor Label: Founder */}
          <motion.div 
            animate={{ 
              x: [0, -9, 6, 0], 
              y: [0, 8, -5, 0] 
            }}
            transition={{ duration: 7.2, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
            className="absolute -top-3 -right-4 flex items-center gap-1.5 z-20 pointer-events-none"
          >
            <MousePointer2 className="w-5 h-5 text-[#40108c] fill-[#40108c] drop-shadow-md -scale-x-100" />
            <span className="px-2.5 py-0.5 rounded-full bg-[#40108c] text-[#f3c72b] border border-[#f3c72b]/30 text-[11px] font-semibold tracking-wide shadow-md whitespace-nowrap">
              Founder
            </span>
          </motion.div>     
          <img 
            src={img4} 
            alt="Average Retention Metric" 
            className="w-full h-auto rounded-2xl border border-black/5"
          />
        </motion.div>

        {/* Main Center Content with ScriptX Logo */}
        <div className="text-center max-w-4xl lg:max-w-5xl mx-auto z-10 relative">
          
          {/* Official ScriptX Brand Badge with Logo */}
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white shadow-sm border border-black/10 mb-6">
            <img 
              src={scriptxLogo} 
              alt="ScriptX Logo" 
              className="w-7 h-7 rounded-full object-cover ring-2 ring-[#f3c72b]/80 shadow-xs"
            />
            <div className="flex items-center gap-2 text-xs">
              <span className="font-headline font-black text-sm tracking-tight text-[#111418]">ScriptX</span>
              <span className="text-neutral-400">|</span>
              <span className="text-[#40108c] font-bold">Personal Branding & Digital Marketing</span>
            </div>
          </div>

          {/* Master Headline */}
          <h1 className="font-headline font-black text-2xl sm:text-5xl md:text-6xl lg:text-6xl text-[#111418] leading-[1.08] tracking-tight mb-6">
            <span className="block whitespace-normal sm:whitespace-nowrap">Become the Undisputed</span>
            <span className="font-serif-display italic font-normal tracking-normal text-[#5B21B6] block">
              Category Leader in Your <br className="hidden sm:inline" />
              <span className="relative inline-block">
                <span>Industry.</span>
                <svg 
                  className="absolute -bottom-2 sm:-bottom-3.5 left-0 w-full h-3 sm:h-4 text-[#f3c72b]" 
                  viewBox="0 0 200 12" 
                  fill="none" 
                  preserveAspectRatio="none"
                >
                  <path d="M 2 7 Q 100 13 198 5" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" />
                </svg>
              </span>
            </span>
          </h1>

          {/* Subtext */}
          <p className="text-base sm:text-lg md:text-xl text-[#475569] font-normal leading-relaxed max-w-2xl mx-auto mb-8">
            People buy from voices they trust not faceless logos. We turn busy founders, doctors, and tech leaders into high-trust industry authorities, delivering <strong className="font-bold text-[#0F172A]">10 to 20 studio-grade videos every month</strong> in just <br />
            <mark className="bg-[#FEF08A] text-[#0F172A] font-semibold px-2 py-0.5 rounded-sm inline-block whitespace-nowrap">
              3 hours of your time.
            </mark>
          </p>

          {/* Signature Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-4">

            {/* Book Strategy Call Button */}
            <button
              onClick={onEnrollClick}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-3.5 sm:px-8 sm:py-4 rounded-full bg-[#5B21B6] hover:bg-[#4C1D95] text-white font-bold text-sm sm:text-base shadow-lg shadow-[#5B21B6]/25 hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
            >
              <span>Book a Free Strategy Call</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </button>

            {/* Watch Client Reels Pill */}
            <button
              onClick={onWatchVideo}
              className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-6 py-3.5 sm:px-7 sm:py-4 rounded-full bg-white hover:bg-neutral-50 text-[#111418] font-semibold text-sm sm:text-base border border-neutral-200/90 shadow-sm hover:shadow transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
            >
              <div className="w-5 h-5 rounded-full border-[1.5px] border-[#5B21B6] flex items-center justify-center text-[#5B21B6]">
                <Play className="w-2.5 h-2.5 fill-[#5B21B6] ml-0.5" />
              </div>
              <span>Watch Client Reels</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
