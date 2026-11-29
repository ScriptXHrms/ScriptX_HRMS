import React, { useState } from 'react';
import { Plus, Minus, Calendar } from 'lucide-react';

export default function CreatorFaq({ onEnrollClick }) {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      id: 1,
      q: '1. How much of my time does this actually take every month?',
      a: 'Only 3 hours per month! You spend 45 minutes on our monthly narrative sprint call to review topics, and approximately 75 to 90 minutes recording all videos. ScriptX handles 95% of the heavy lifting from scriptwriting to post-production, thumbnails, and multi-channel posting.'
    },
    {
      id: 2,
      q: '2. Do I review and approve every script and edit before it goes live?',
      a: 'Yes, 100%. Nothing ever goes live without your explicit sign-off. We provide an interactive review dashboard where you can request timestamped tweaks with one click.'
    },
    {
      id: 3,
      q: '3. What if my industry is highly technical, clinical, or enterprise B2B?',
      a: 'Boring and technical niches generate the highest revenue. We specialize in translating technical depth, medical science, and enterprise workflows into captivating 60-second authority videos.'
    },
    {
      id: 4,
      q: '4. What if I feel camera-shy or have never recorded videos before?',
      a: 'Our shoot director coaches you live on every single take. We use conversational anchoring, natural pause pacing, and multi-take editing magic so you look relaxed, commanding, and authoritative.'
    },
    {
      id: 5,
      q: '5. Will you sign an MoM before we start working together?',
      a: 'Yes, definitely. Every onboarding starts with a mutually signed MoM locking in deliverables, timelines, and confidentiality your raw footage stay completely protected.'
    }
  ];

  const toggleFaq = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-16 md:py-24 bg-white relative">
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Heading, Subtitle & Niche Strategy Box */}
          <div className="lg:col-span-5">
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EDE9FE] text-[#7C3AED] text-[11px] font-bold uppercase tracking-wider mb-4">
              <span>EXECUTIVE FAQ</span>
            </div>

            {/* Headline - "Answers before we launch" on Line 1, "your brand." on Line 2 */}
            <h2 className="font-headline text-3xl sm:text-4xl lg:text-[40px] font-bold text-[#111418] tracking-tight leading-[1.18] mb-4">
              <span className="whitespace-nowrap">
                Answers before we{' '}
                <span className="font-serif-display italic font-normal text-[#5B21B6]">launch</span>
              </span>
              <br />
              <span className="font-serif-display italic font-normal text-[#5B21B6]">your brand.</span>
            </h2>

            {/* Subtitle */}
            <p className="text-neutral-500 text-xs sm:text-[13px] leading-relaxed mb-7 max-w-sm">
              Everything busy founders and medical leaders ask about time commitment, creative control, and IP protection.
            </p>

            {/* Niche Discussion Card */}
            <div className="bg-[#F8F7F4] border border-[#E9E7E2] rounded-2xl p-5 sm:p-6 max-w-sm">
              <h3 className="font-headline font-bold text-xs sm:text-sm text-[#111418] mb-1.5">
                Want to discuss your specific niche?
              </h3>
              <p className="text-neutral-500 text-[11px] sm:text-xs leading-relaxed mb-4">
                Speak directly with our Creative Director to see tailored sample scripts.
              </p>
              <button
                onClick={onEnrollClick}
                className="bg-[#111418] hover:bg-black text-white px-4 py-2.5 rounded-full text-xs font-semibold flex items-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-xs cursor-pointer"
              >
                <Calendar className="w-3.5 h-3.5 text-neutral-300" />
                <span>Book a 1-on-1 Strategy Call</span>
              </button>
            </div>
          </div>

          {/* Right Column: 5 Accordion Items */}
          <div className="lg:col-span-7 space-y-3 sm:space-y-3.5">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl border transition-all duration-200 ${
                    isOpen 
                      ? 'bg-white border-[#7C3AED]/40 shadow-xs' 
                      : 'bg-[#F8F7F4] border-[#E9E7E2] hover:bg-white hover:border-[#7C3AED]/30'
                  }`}
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full py-3.5 sm:py-4 px-5 sm:px-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-headline font-bold text-xs sm:text-[13.5px] md:text-sm text-[#111418] tracking-tight leading-snug">
                      {faq.q}
                    </span>
                    <span className="text-[#7C3AED] flex-shrink-0 ml-2">
                      {isOpen ? (
                        <Minus className="w-4 h-4 text-[#7C3AED] stroke-[2.2]" />
                      ) : (
                        <Plus className="w-4 h-4 text-[#7C3AED] stroke-[2.2]" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 pt-0 text-xs sm:text-[13px] text-neutral-600 leading-relaxed animate-in fade-in duration-150">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
