import React, { useState, useEffect, useCallback, useRef } from 'react';
import { MousePointer2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AUTO_ADVANCE_MS = 3800;

export default function MobileClientDeck({ cards }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const didSwipeRef = useRef(false);
  const [isSmUp, setIsSmUp] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 640px)').matches : false
  );
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : false
  );

  useEffect(() => {
    const smMedia = window.matchMedia('(min-width: 640px)');
    const lgMedia = window.matchMedia('(min-width: 1024px)');

    const syncBreakpoints = () => {
      setIsSmUp(smMedia.matches);
      setIsDesktop(lgMedia.matches);
    };

    syncBreakpoints();
    smMedia.addEventListener('change', syncBreakpoints);
    lgMedia.addEventListener('change', syncBreakpoints);

    return () => {
      smMedia.removeEventListener('change', syncBreakpoints);
      lgMedia.removeEventListener('change', syncBreakpoints);
    };
  }, []);

  const total = cards.length;

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Auto-cycle cards smoothly on mobile/tablet viewports
  useEffect(() => {
    if (isPaused || isDesktop || total <= 1) return;

    const timer = setInterval(goNext, AUTO_ADVANCE_MS);
    return () => clearInterval(timer);
  }, [activeIndex, isPaused, isDesktop, total, goNext]);

  const handlePanEnd = (_, info) => {
    setIsPaused(false);
    if (info.offset.x < -30 || info.velocity.x < -280) {
      didSwipeRef.current = true;
      goNext();
      setTimeout(() => {
        didSwipeRef.current = false;
      }, 80);
    } else if (info.offset.x > 30 || info.velocity.x > 280) {
      didSwipeRef.current = true;
      goPrev();
      setTimeout(() => {
        didSwipeRef.current = false;
      }, 80);
    }
  };

  const sideOffset = isSmUp ? 82 : 46;
  const activeCard = cards[activeIndex];

  const getSlotStyle = (rel) => {
    if (rel === 0) {
      return { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1, zIndex: 30 };
    }
    if (rel === 1) {
      return { x: sideOffset, y: 12, scale: 0.85, rotate: 7, opacity: 0.84, zIndex: 20 };
    }
    if (rel === total - 1) {
      return { x: -sideOffset, y: 12, scale: 0.85, rotate: -7, opacity: 0.84, zIndex: 20 };
    }
    return { x: 0, y: 20, scale: 0.72, rotate: 0, opacity: 0, zIndex: 10 };
  };

  return (
    <div className="lg:hidden mt-6 mb-1 relative flex flex-col items-center">
      {/* Subtle section header badge */}
      <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#40108c]/85 mb-3">
        <span className="w-1.5 h-1.5 rounded-full bg-[#f3c72b] animate-pulse" />
        <span>Verified Client Profiles</span>
      </div>

      {/* Interactive 3D Fanned Orbital Deck */}
      <motion.div
        onPanEnd={handlePanEnd}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onPointerDown={() => setIsPaused(true)}
        onPointerUp={() => setIsPaused(false)}
        onPointerCancel={() => setIsPaused(false)}
        className="relative w-full max-w-[360px] sm:max-w-[440px] h-[188px] sm:h-[206px] flex items-center justify-center touch-pan-y select-none cursor-grab active:cursor-grabbing"
      >
        {/* Ambient Violet & Gold Aura behind the dark cards */}
        <div className="absolute inset-x-10 inset-y-4 bg-gradient-to-r from-[#40108c]/20 via-[#f3c72b]/20 to-[#5B21B6]/20 rounded-full blur-2xl pointer-events-none" />

        {cards.map((card, index) => {
          const rel = (index - activeIndex + total) % total;
          const isFront = rel === 0;
          const slot = getSlotStyle(rel);

          return (
            <motion.div
              key={card.id}
              initial={false}
              animate={{
                x: slot.x,
                y: slot.y,
                scale: slot.scale,
                rotate: slot.rotate,
                opacity: slot.opacity,
              }}
              style={{ zIndex: slot.zIndex }}
              transition={{
                type: 'spring',
                stiffness: 260,
                damping: 24,
                mass: 0.85,
              }}
              onClick={() => {
                if (!isFront && !didSwipeRef.current) {
                  setActiveIndex(index);
                }
              }}
              className={`absolute w-[252px] sm:w-[292px] ${
                isFront ? 'pointer-events-auto' : 'cursor-pointer pointer-events-auto'
              }`}
            >
              {/* Gentle Continuous Hover-Float Wrapper for Active Card */}
              <motion.div
                animate={isFront ? { y: [0, -5, 0] } : { y: 0 }}
                transition={
                  isFront
                    ? { duration: 4, repeat: Infinity, ease: 'easeInOut' }
                    : { duration: 0.3 }
                }
                className="relative"
              >
                {/* Floating Cursor Role Tag (matches Desktop Signature) */}
                <AnimatePresence>
                  {isFront && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.75, y: 6 }}
                      animate={{
                        opacity: 1,
                        scale: 1,
                        x: [0, 6, -4, 0],
                        y: [0, -5, 3, 0],
                      }}
                      exit={{ opacity: 0, scale: 0.75 }}
                      transition={{
                        opacity: { duration: 0.2 },
                        scale: { type: 'spring', stiffness: 320, damping: 20 },
                        x: { duration: 5.5, repeat: Infinity, ease: 'easeInOut' },
                        y: { duration: 5.5, repeat: Infinity, ease: 'easeInOut' },
                      }}
                      className="absolute -top-3.5 left-2.5 flex items-center gap-1 z-30 pointer-events-none"
                    >
                      <MousePointer2 className="w-4 h-4 text-[#40108c] fill-[#40108c] drop-shadow-md" />
                      <span className="px-2.5 py-0.5 rounded-full bg-[#40108c] text-[#f3c72b] border border-[#f3c72b]/40 text-[10px] font-bold tracking-wide shadow-md whitespace-nowrap">
                        {card.role}
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Glowing Animated Rim */}
                <div
                  className={`rounded-2xl p-[1.5px] transition-all duration-300 ${
                    isFront
                      ? 'bg-gradient-to-br from-[#f3c72b]/90 via-[#5B21B6] to-[#40108c] shadow-[0_18px_36px_-10px_rgba(64,16,140,0.45)]'
                      : 'bg-black/25 shadow-lg'
                  }`}
                >
                  {/* Studio Dark Inner Card Frame (Matches #0B0F15 screenshot background) */}
                  <div className="relative rounded-[14.5px] bg-[#0B0F15] p-2 sm:p-2.5 overflow-hidden">
                    {/* Holographic Sheen Beam sweeping across front card */}
                    {isFront && (
                      <div className="pointer-events-none absolute inset-0 overflow-hidden z-20">
                        <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-white/15 to-transparent animate-card-sheen" />
                      </div>
                    )}

                    {/* Fixed Height Container prevents card resize jumps */}
                    <div className="h-[118px] sm:h-[136px] flex items-center justify-center">
                      <img
                        src={card.img}
                        alt={card.alt}
                        draggable={false}
                        className="max-h-full max-w-full w-auto h-auto object-contain rounded-lg pointer-events-none"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Interactive Story-Style Creator Dock & Progress Bars */}
      <div className="mt-2 inline-flex items-center gap-3 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-black/10 shadow-xs">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCard.id}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22 }}
            className="flex items-center gap-1.5 text-[11px] font-semibold text-[#111418] whitespace-nowrap"
          >
            <span className="font-bold">{activeCard.name}</span>
            <span className="text-neutral-300">•</span>
            <span className="text-[#5B21B6] font-bold">{activeCard.followers}</span>
          </motion.div>
        </AnimatePresence>

        {/* Segmented Progress Pills */}
        <div className="flex items-center gap-1.5" role="tablist" aria-label="Client profiles">
          {cards.map((card, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={card.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`View ${card.name} profile`}
                onClick={() => setActiveIndex(index)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer overflow-hidden ${
                  isActive
                    ? 'w-7 bg-[#40108c]/15'
                    : 'w-2 bg-neutral-300 hover:bg-[#40108c]/40'
                }`}
              >
                {isActive &&
                  (isPaused ? (
                    <div className="w-full h-full bg-gradient-to-r from-[#40108c] to-[#f3c72b] opacity-70 rounded-full" />
                  ) : (
                    <motion.div
                      key={`${card.id}-${activeIndex}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{
                        duration: AUTO_ADVANCE_MS / 1000,
                        ease: 'linear',
                      }}
                      className="w-full h-full origin-left bg-gradient-to-r from-[#40108c] to-[#f3c72b] rounded-full"
                    />
                  ))}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
