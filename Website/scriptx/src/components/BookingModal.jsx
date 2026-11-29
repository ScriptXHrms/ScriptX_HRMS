import React, { useState } from 'react';
import { 
  X, 
  MessageCircle, 
  CheckCircle2, 
  Calendar,
  ExternalLink,
  Palette, 
  ShieldCheck, 
  Clock 
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function BookingModal({ isOpen, onClose, initialPlan = '15' }) {
  const [activePlan, setActivePlan] = useState(initialPlan || '15');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    company: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [calendlyUrlState, setCalendlyUrlState] = useState('');

  React.useEffect(() => {
    if (initialPlan) {
      setActivePlan(initialPlan);
    }
  }, [initialPlan]);

  if (!isOpen) return null;

  const planDetails = {
    '10': {
      videos: '10 Videos / month',
      price: '₹40,000',
      priceNum: '40K',
      bgChanges: '1 Studio Background Setup',
      badge: 'Starter Engine'
    },
    '15': {
      videos: '15 Videos / month',
      price: '₹60,000',
      priceNum: '60K',
      bgChanges: '2 Distinct Background Changes',
      badge: '★ Most Popular for Founders'
    },
    '20': {
      videos: '20 Videos / month',
      price: '₹80,000',
      priceNum: '80K',
      bgChanges: '3 Distinct Background Changes',
      badge: 'Market Dominance'
    }
  };

  const currentPlan = planDetails[activePlan] || planDetails['15'];

  const handleScheduleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const calendlyBase = 'https://calendly.com/admin-script-x/30min';
    const params = new URLSearchParams({
      name: formData.name,
      email: formData.email,
      a1: formData.phone,
      a2: formData.company
    });
    const finalCalendlyUrl = `${calendlyBase}?${params.toString()}`;
    setCalendlyUrlState(finalCalendlyUrl);

    try {
      confetti({
        particleCount: 140,
        spread: 80,
        origin: { y: 0.5 }
      });
    } catch (err) {
      if (err) {}
    }

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      window.open(finalCalendlyUrl, '_blank');
    }, 500);
  };

  const handleWhatsAppChat = () => {
    const messageLines = [
      '*ScriptX Personal Branding Inquiry*',
      '━━━━━━━━━━━━━━━━━━━━━━━━━━',
      formData.name ? `• *Name:* ${formData.name}` : null,
      formData.company ? `• *Company / Brand:* ${formData.company}` : null,
      formData.phone ? `• *WhatsApp:* ${formData.phone}` : null,
      formData.email ? `• *Email:* ${formData.email}` : null,
      `• *Selected Package:* ${currentPlan.videos} — ${currentPlan.price}/month`,
      formData.message ? `• *Brand Goal:* ${formData.message}` : null,
      '━━━━━━━━━━━━━━━━━━━━━━━━━━',
      'Sent via ScriptX Digital Marketing Website'
    ].filter(Boolean).join('\n');

    const whatsappUrl = `https://wa.me/917604829279?text=${encodeURIComponent(messageLines)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-xl rounded-3xl bg-white border border-black/10 p-6 sm:p-8 shadow-[0_25px_70px_rgba(0,0,0,0.18)] text-[#111418] overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Subtle Ambient Radial Glow (#40108c & #f3c72b) */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#40108c]/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-52 h-52 bg-[#f3c72b]/15 rounded-full blur-3xl pointer-events-none" />

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-500 hover:text-[#111418] flex items-center justify-center transition-colors border border-black/5 cursor-pointer z-20"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="py-8 text-center animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 rounded-full bg-purple-500/15 border border-purple-500/30 text-[#40108c] flex items-center justify-center mx-auto mb-4 shadow-sm">
              <CheckCircle2 className="w-8 h-8 text-[#40108c]" />
            </div>

            <h3 className="font-headline font-black text-2xl sm:text-3xl text-[#111418] mb-2">
              Calendly Booking Opened!
            </h3>
            
            <p className="text-neutral-600 text-sm max-w-md mx-auto mb-6 leading-relaxed">
              Thank you, <strong>{formData.name}</strong>. Pick a convenient 30-minute slot on Calendly for your <strong>{currentPlan.videos}</strong> strategy sprint.
            </p>

            <div className="p-4 rounded-2xl bg-[#F9F9F7] border border-black/10 max-w-md mx-auto mb-6 text-left text-xs font-mono text-[#111418] space-y-1">
              <div><span className="text-neutral-500">Name:</span> {formData.name}</div>
              <div><span className="text-neutral-500">Company:</span> {formData.company}</div>
              <div><span className="text-neutral-500">Package:</span> {currentPlan.videos} ({currentPlan.price}/mo)</div>
              <div><span className="text-neutral-500">Calendly:</span> admin-script-x/30min</div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={calendlyUrlState || "https://calendly.com/admin-script-x/30min"}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3 rounded-full btn-brand-gradient text-white font-bold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-all shadow-md"
              >
                <ExternalLink className="w-4 h-4 text-[#f3c72b]" />
                <span>Re-Open Calendly</span>
              </a>
              <button
                onClick={handleWhatsAppChat}
                className="w-full sm:w-auto px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-all shadow-md"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>Chat on WhatsApp</span>
              </button>
              <button
                onClick={onClose}
                className="w-full sm:w-auto px-6 py-3 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-700 font-medium text-xs transition-colors border border-black/5"
              >
                Close Window
              </button>
            </div>
          </div>
        ) : (
          <div>
            
            {/* Top Pill & Title */}
            <div className="mb-4">
              <h3 className="font-headline font-black text-2xl sm:text-3xl text-[#111418] tracking-tight">
                Lock In Your Video Retainer
              </h3>
              <p className="text-xs text-[#6B7280] mt-1">
                Fill in your details below to schedule your 1-on-1 strategy call with our Creative Director.
              </p>
            </div>

            {/* Interactive Package Selector */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#111418]">
                  Select Video Retainer Package:
                </span>
                <span className="text-[10px] font-mono text-[#5B21B6] font-bold bg-[#EDE9FE] px-2.5 py-0.5 rounded-full">
                  Click to switch
                </span>
              </div>

              {/* 3 Clickable Package Cards */}
              <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
                {[
                  { id: '10', title: '10 Videos', priceNum: '₹40,000', bgs: '1 Background', badge: 'Starter' },
                  { id: '15', title: '15 Videos', priceNum: '₹60,000', bgs: '2 Backgrounds', badge: '★ Most Popular' },
                  { id: '20', title: '20 Videos', priceNum: '₹80,000', bgs: '3 Backgrounds', badge: 'Dominance' }
                ].map((pkg) => {
                  const isSelected = activePlan === pkg.id;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => setActivePlan(pkg.id)}
                      className={`p-2.5 sm:p-3 rounded-2xl text-left border transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between ${
                        isSelected
                          ? 'btn-brand-gradient text-white border-[#f3c72b] shadow-lg shadow-purple-900/30 scale-[1.02]'
                          : 'bg-[#F9F9F7] hover:bg-white text-neutral-800 border-black/10 hover:border-[#5B21B6]/40'
                      }`}
                    >
                      {/* Top Badge */}
                      <span className={`inline-block text-[9px] font-bold tracking-tight px-1.5 py-0.5 rounded-md mb-1.5 ${
                        isSelected ? 'bg-white/20 text-[#f3c72b]' : 'bg-neutral-200/80 text-neutral-600'
                      }`}>
                        {pkg.badge}
                      </span>

                      {/* Title */}
                      <div className="font-headline font-bold text-xs sm:text-[13px] tracking-tight leading-tight mb-1">
                        {pkg.title}
                        <span className="text-[9px] font-normal block opacity-80">/ month</span>
                      </div>

                      {/* Price */}
                      <div className={`font-serif-display italic font-bold text-base sm:text-lg leading-tight ${
                        isSelected ? 'text-[#f3c72b]' : 'text-[#40108c]'
                      }`}>
                        {pkg.priceNum}
                      </div>

                      {/* Backgrounds */}
                      <div className={`text-[10px] truncate mt-1.5 flex items-center gap-1 ${
                        isSelected ? 'text-white/85' : 'text-neutral-500'
                      }`}>
                        <Palette className="w-2.5 h-2.5 flex-shrink-0" />
                        <span>{pkg.bgs}</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Selected package confirmation summary */}
              <div className="mt-2.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#FAF8FC] via-white to-[#FDFBF7] border border-[#40108c]/20 flex items-center justify-between text-xs shadow-2xs">
                <span className="text-neutral-700 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#5B21B6] flex-shrink-0" />
                  <span>Selected: <strong className="text-[#111418]">{currentPlan.videos}</strong> ({currentPlan.bgChanges})</span>
                </span>
                <span className="font-serif-display italic font-bold text-[#40108c] text-sm sm:text-base">
                  {currentPlan.price}<span className="text-[10px] font-mono not-italic font-normal text-neutral-500"> /mo</span>
                </span>
              </div>
            </div>

            {/* The Form with Mandatory Fields */}
            <form onSubmit={handleScheduleSubmit} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Name */}
                <div>
                  <label className="block text-[11px] font-semibold text-[#111418] mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Alex Rivera"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F9F9F7] border border-black/10 focus:border-[#40108c] focus:bg-white focus:outline-none text-[#111418] text-xs placeholder:text-neutral-400 transition-colors shadow-2xs"
                  />
                </div>

                {/* Company */}
                <div>
                  <label className="block text-[11px] font-semibold text-[#111418] mb-1">
                    Company / Brand *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="e.g. Acme Tech"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F9F9F7] border border-black/10 focus:border-[#40108c] focus:bg-white focus:outline-none text-[#111418] text-xs placeholder:text-neutral-400 transition-colors shadow-2xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Phone */}
                <div>
                  <label className="block text-[11px] font-semibold text-[#111418] mb-1">
                    WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F9F9F7] border border-black/10 focus:border-[#40108c] focus:bg-white focus:outline-none text-[#111418] text-xs placeholder:text-neutral-400 transition-colors shadow-2xs"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-[11px] font-semibold text-[#111418] mb-1">
                    Work Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex@company.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F9F9F7] border border-black/10 focus:border-[#40108c] focus:bg-white focus:outline-none text-[#111418] text-xs placeholder:text-neutral-400 transition-colors shadow-2xs"
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-[11px] font-semibold text-[#111418] mb-1">
                  Brand Goal
                </label>
                <textarea
                  rows={2}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="e.g. Scaling personal brand to generate high-ticket leads..."
                  className="w-full px-3.5 py-2 rounded-xl bg-[#F9F9F7] border border-black/10 focus:border-[#40108c] focus:bg-white focus:outline-none text-[#111418] text-xs placeholder:text-neutral-400 transition-colors resize-none shadow-2xs"
                />
              </div>

              {/* Buttons: Mandatory Schedule Button & WhatsApp Option */}
              <div className="space-y-2 pt-1">
                {/* Mandatory Primary Schedule Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-full btn-brand-gradient text-white font-headline font-bold text-xs uppercase tracking-wider shadow-xl flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-50 cursor-pointer border border-[#f3c72b]/60"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <Calendar className="w-4 h-4 text-[#f3c72b]" />
                      <span>Schedule 01-Hr Strategy Call &rarr;</span>
                    </>
                  )}
                </button>

                {/* Direct WhatsApp Option */}
                <button
                  type="button"
                  onClick={handleWhatsAppChat}
                  className="w-full py-2.5 rounded-full bg-[#F4F4F2] hover:bg-neutral-200/80 text-neutral-700 font-headline font-semibold text-xs flex items-center justify-center gap-2 transition-all border border-black/5 cursor-pointer"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>Or Chat Directly on WhatsApp</span>
                </button>
              </div>
            </form>

          </div>
        )}

      </div>
    </div>
  );
}
