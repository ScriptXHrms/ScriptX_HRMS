import React from 'react';
import { ArrowRight, Phone, Mail } from 'lucide-react';
import { LinkedInIcon, TwitterXIcon, InstagramIcon, YouTubeIcon, WhatsAppIcon } from './Icons';
import scriptxLogo from '../assets/scriptx-logo.jpeg';

export default function FinalCtaFooter({ onEnrollClick }) {
  return (
    <footer id="contact" className="bg-[#EDEEEC] text-[#111418] relative overflow-hidden pt-4 pb-12">
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Main Final Dark CTA Card matching Image 1 */}
        <div className="relative rounded-[32px] bg-[#0A0713] text-white p-8 sm:p-14 md:p-20 overflow-hidden border border-white/10 shadow-2xl text-center mb-16">
          
          {/* Ambient Glows */}
          <div className="absolute -top-24 right-0 w-[450px] h-[450px] bg-[#6D28D9]/25 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute -bottom-24 left-0 w-[380px] h-[380px] bg-[#4338CA]/20 rounded-full blur-[120px] pointer-events-none" />

          {/* Pill Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-amber-400/30 text-amber-200 text-xs font-semibold mb-8 backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            <span>4 Onboarding Spots Available This Month</span>
          </div>

          {/* Headline */}
          <h2 className="font-headline text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.12] mb-5">
            Your Competitors Are Already <br />
            <span className="font-serif-display italic font-normal text-white">
              Taking Your Market Share.
            </span>
          </h2>

          {/* Subtitle */}
          <p className="text-neutral-400 text-xs sm:text-sm md:text-base max-w-2xl mx-auto leading-relaxed mb-9">
            The best-known leader always beats the best-kept secret. Partner with ScriptX to build an undeniable personal brand that attracts inbound clients, talent, and investors on autopilot.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 relative z-10">
            <button
              onClick={onEnrollClick}
              className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#6D28D9] hover:bg-[#5B21B6] text-white text-xs sm:text-sm tracking-tight shadow-lg shadow-purple-900/50 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Book Your 1-on-1 Strategy Call</span>
              <span>&rarr;</span>
            </button>
            <a
              href="https://wa.me/917604829279?text=Hi%20ScriptX%2C%20I%20would%20like%20to%20learn%20more%20about%20your%20executive%20personal%20branding%20packages."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-[#18181B] hover:bg-[#27272A] text-white text-xs sm:text-sm border border-white/10 hover:border-white/20 transition-all flex items-center justify-center gap-2 cursor-pointer backdrop-blur-sm"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

        </div>

        {/* Footer Navigation & Social Links with ScriptX Logo */}
        <div className="pt-8 border-t border-black/10 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-neutral-600">
          
          {/* Logo & Tag */}
          <div className="flex items-center gap-3">
            <img 
              src={scriptxLogo} 
              alt="ScriptX Logo" 
              className="w-9 h-9 rounded-full object-cover ring-2 ring-[#40108c]/40 shadow-xs"
            />
            <div>
              <span className="font-headline font-bold text-[#111418] text-base block tracking-tight">
                ScriptX Private Limited 
              </span>
              <span className="text-[11px] text-neutral-500">
                Personal Branding & Digital Marketing Agency
              </span>
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-3">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-white hover:bg-neutral-100 text-neutral-600 hover:text-[#0077b5] border border-black/10 shadow-xs flex items-center justify-center transition-colors"
              title="LinkedIn"
            >
              <LinkedInIcon className="w-4 h-4" />
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-white hover:bg-neutral-100 text-neutral-600 hover:text-black border border-black/10 shadow-xs flex items-center justify-center transition-colors"
              title="Twitter / X"
            >
              <TwitterXIcon className="w-4 h-4" />
            </a>
            <a
              href="https://www.instagram.com/scriptx2026"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-white hover:bg-neutral-100 text-neutral-600 hover:text-[#40108c] border border-black/10 shadow-xs flex items-center justify-center transition-colors"
              title="Instagram"
            >
              <InstagramIcon className="w-4 h-4" />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-white hover:bg-neutral-100 text-neutral-600 hover:text-rose-600 border border-black/10 shadow-xs flex items-center justify-center transition-colors"
              title="YouTube"
            >
              <YouTubeIcon className="w-4 h-4" />
            </a>
          </div>

          {/* Contact Links */}
          <div className="flex items-center gap-3.5 text-[11px] text-neutral-600">
            <a 
              href="tel:+917604829279" 
              className="hover:text-[#40108c] hover:underline transition-colors font-medium cursor-pointer flex items-center gap-1.5 group"
            >
              <Phone className="w-3.5 h-3.5 text-neutral-400 group-hover:text-[#40108c] transition-colors" />
              <span>+91 7604 829 279</span>
            </a>
            <span className="text-neutral-300">•</span>
            <a 
              href="mailto:admin@script-x.in" 
              className="hover:text-[#40108c] hover:underline transition-colors font-medium cursor-pointer flex items-center gap-1.5 group"
            >
              <Mail className="w-3.5 h-3.5 text-neutral-400 group-hover:text-[#40108c] transition-colors" />
              <span>admin@script-x.in</span>
            </a>
          </div>

        </div>

        <div className="text-center text-[10px] text-neutral-500 mt-6 font-mono">
          © 2026 ScriptX Private Limited. All rights reserved.
        </div>

      </div>
    </footer>
  );
}
