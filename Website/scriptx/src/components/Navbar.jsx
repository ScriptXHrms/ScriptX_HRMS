import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  Menu, 
  X,
  Calendar
} from 'lucide-react';
import { WhatsAppIcon } from './Icons';
import scriptxLogo from '../assets/scriptx-logo.jpeg';

export default function Navbar({ onEnrollClick }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Client Reels', targetId: 'results' },
    { name: 'Production', targetId: 'production' },
    { name: 'Packages', targetId: 'pricing' },
    { name: 'FAQ', targetId: 'faq' },
    { name: 'Contact', targetId: 'contact' },
  ];

  const scrollToSection = (e, targetId) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.getElementById(targetId);
    if (element) {
      const yOffset = -75; // Account for fixed navbar height
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-3 sm:top-4 left-0 right-0 z-50 px-3 sm:px-6 pointer-events-none">
      <div className="max-w-[1140px] mx-auto pointer-events-auto">
        <div className={`transition-all duration-300 rounded-full px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between border ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-xl border-black/10 shadow-[0_12px_40px_rgba(0,0,0,0.08)]' 
            : 'bg-white/80 backdrop-blur-md border-black/5 shadow-[0_8px_30px_rgba(0,0,0,0.04)]'
        }`}>
          
          {/* Brand Logo & Title */}
          <a 
            href="#hero" 
            onClick={(e) => scrollToSection(e, 'hero')}
            className="flex items-center gap-2.5 group cursor-pointer"
          >
            <img 
              src={scriptxLogo} 
              alt="ScriptX Logo" 
              className="w-8 h-8 rounded-full object-cover ring-2 ring-[#40108c]/40 group-hover:ring-[#f3c72b] transition-all"
            />
            <div className="flex flex-col">
              <span className="font-headline font-bold text-sm sm:text-base text-[#111418] tracking-tight leading-none">
                ScriptX
              </span>
              <span className="text-[10px] text-neutral-500 font-medium">
                Personal Branding & Digital Marketing Agency
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1 bg-[#F5F4F0]/80 px-3 py-1.5 rounded-full border border-black/5">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={`#${link.targetId}`}
                onClick={(e) => scrollToSection(e, link.targetId)}
                className="px-3.5 py-1 text-xs font-semibold text-neutral-600 hover:text-[#5B21B6] rounded-full hover:bg-white transition-all cursor-pointer"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden sm:flex items-center gap-2.5">
            <a
              href="https://wa.me/917604829279?text=Hello%20ScriptX%20Team%2C%20I%20would%20like%20to%20learn%20more%20about%20your%20executive%20personal%20branding%20packages."
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-[#FAF9F5] hover:bg-[#F0EEE6] text-[#25D366] border border-black/5 transition-all shadow-2xs"
              title="Chat on WhatsApp"
            >
              <WhatsAppIcon className="w-4 h-4 fill-current" />
            </a>

            <button
              onClick={onEnrollClick}
              className="flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-full bg-[#111418] hover:bg-black text-white font-headline font-bold text-xs shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5 text-neutral-300" />
              <span>Book Call</span>
              <ArrowRight className="w-3 h-3 text-neutral-400" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-full text-neutral-700 hover:bg-neutral-100 border border-black/5 cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-2 rounded-3xl bg-white/95 backdrop-blur-2xl border border-black/10 p-5 shadow-2xl animate-in slide-in-from-top-2 duration-200 pointer-events-auto">
            <div className="flex flex-col space-y-1.5">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={`#${link.targetId}`}
                  onClick={(e) => scrollToSection(e, link.targetId)}
                  className="px-4 py-2.5 rounded-xl text-sm font-semibold text-neutral-700 hover:text-[#5B21B6] hover:bg-neutral-50 transition-colors"
                >
                  {link.name}
                </a>
              ))}
              
              <div className="pt-3 border-t border-black/10 flex flex-col gap-2 mt-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onEnrollClick();
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-[#111418] text-white font-bold text-xs uppercase tracking-wider shadow-md"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Strategy Call</span>
                </button>
                
                <a
                  href="https://wa.me/917604829279?text=Hello%20ScriptX%20Team%2C%20I%20would%20like%20to%20learn%20more%20about%20your%20executive%20personal%20branding%20packages."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-full bg-[#F5F4F0] text-neutral-800 font-semibold text-xs border border-black/5"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        )}

      </div>
    </header>
  );
}
