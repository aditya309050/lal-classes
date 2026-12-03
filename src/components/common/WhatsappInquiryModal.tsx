import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  X, 
  GraduationCap, 
  CreditCard, 
  Shield, 
  MapPin, 
  Send, 
  PhoneCall, 
  Sparkles, 
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import { getReceptionistWhatsappUrl, SCHOOL_INFO } from '../../data/mockData';

export const WhatsappInquiryModal: React.FC = () => {
  const { isWhatsappModalOpen, setIsWhatsappModalOpen } = useApp();
  const [customText, setCustomText] = useState('');

  if (!isWhatsappModalOpen) return null;

  const handleClose = () => {
    setIsWhatsappModalOpen(false);
    setCustomText('');
  };

  const handleOptionSelect = (msg: string) => {
    window.open(getReceptionistWhatsappUrl(msg), '_blank');
    handleClose();
  };

  const handleSendCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const message = customText.trim() 
      ? `Hello Sir, ${customText.trim()}`
      : 'Hello Sir, I have an inquiry regarding Lal Classes Concept School. Please guide me.';
    window.open(getReceptionistWhatsappUrl(message), '_blank');
    handleClose();
  };

  const inquiryOptions = [
    {
      id: 'admission',
      title: 'Inquiry regarding Admission',
      badge: 'Session 2026-27',
      badgeColor: 'bg-red-100 text-red-800 border-red-200',
      description: 'Admission procedure, eligibility, offline & online registration forms for Class I to VIII.',
      icon: GraduationCap,
      iconBg: 'bg-red-50 text-red-700 border-red-200',
      message: 'Hello Sir, I have an inquiry regarding Admission for Session 2026-27 at Lal Classes Concept School. Please guide me.'
    },
    {
      id: 'fee',
      title: 'Inquiry regarding Fee',
      badge: 'Transparent & Secure',
      badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      description: 'Tuition fees, admission fee structure, term schedule, and online UPI / card payment method.',
      icon: CreditCard,
      iconBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      message: 'Hello Sir, I have an inquiry regarding School Fee Structure and Online Payment at Lal Classes Concept School. Please guide me.'
    },
    {
      id: 'sainik-rms',
      title: 'Inquiry regarding Sainik / RMS Entrance Batch',
      badge: 'Flagship Prep',
      badgeColor: 'bg-amber-100 text-amber-900 border-amber-200',
      description: 'Special foundation batches for Sainik School Nalanda/Gopalganj, Military School (RMS) & R.K. Mission.',
      icon: Shield,
      iconBg: 'bg-amber-50 text-amber-800 border-amber-200',
      message: 'Hello Sir, I have an inquiry regarding Sainik School & Military School (RMS) Entrance Preparation batch at Lal Classes Concept School.'
    },
    {
      id: 'campus',
      title: 'Inquiry regarding Campus Visit & Timings',
      badge: 'Bihar Sharif',
      badgeColor: 'bg-blue-100 text-blue-800 border-blue-200',
      description: 'Campus location at Musadpur, meeting Principal Devendra Prasad (Devi Lal), and day class hours.',
      icon: MapPin,
      iconBg: 'bg-blue-50 text-blue-700 border-blue-200',
      message: 'Hello Sir, I have an inquiry regarding School Timings and would like to visit the Lal Classes Concept School campus in Bihar Sharif.'
    }
  ];

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/75 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={handleClose}
    >
      <div 
        className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh] animate-in zoom-in-95 duration-200"
        onClick={e => e.stopPropagation()}
      >
        {/* Header - WhatsApp Deep Emerald Theme */}
        <div className="bg-[#075E54] text-white p-5 sm:p-6 relative shrink-0 shadow-md">
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 p-2 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center space-x-3.5 pr-8">
            <div className="relative">
              <div className="w-12 h-12 rounded-2xl bg-white p-1.5 flex items-center justify-center shadow-md">
                <img 
                  src="/live-assets/logo.webp" 
                  alt="Lal Classes Logo" 
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
              </div>
              <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-emerald-400 border-2 border-[#075E54] rounded-full"></span>
            </div>

            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="font-black text-base sm:text-lg font-['Outfit'] tracking-tight text-white">
                  Lal Classes Reception Desk
                </h3>
                <CheckCircle2 className="w-4 h-4 text-emerald-300 fill-emerald-300/20" />
              </div>
              <p className="text-xs text-emerald-100 font-medium">
                Official WhatsApp Assistance Desk • Bihar Sharif
              </p>
              <p className="text-[11px] text-amber-300 font-bold mt-0.5">
                Direct Helpline: +91 8969940709
              </p>
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5 bg-slate-50 flex-1 text-slate-800">
          
          {/* Greeting Banner */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-1">
            <h4 className="text-sm font-black text-slate-900 font-['Outfit'] flex items-center gap-1.5">
              <span>Hello Sir / Ma&apos;am! 🙏</span>
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Please choose an inquiry option below. Tapping any option will automatically prepare your inquiry message and open WhatsApp directly with our reception counter:
            </p>
          </div>

          {/* Inquiry Options Grid */}
          <div className="space-y-2.5">
            {inquiryOptions.map((opt) => {
              const IconComp = opt.icon;
              return (
                <button
                  key={opt.id}
                  onClick={() => handleOptionSelect(opt.message)}
                  className="w-full p-3.5 rounded-2xl bg-white hover:bg-emerald-50/70 border border-slate-200 hover:border-emerald-300 text-left transition-all duration-200 shadow-2xs hover:shadow-sm group cursor-pointer active:scale-98 flex items-start gap-3"
                >
                  <div className={`p-2.5 rounded-xl border shrink-0 ${opt.iconBg} group-hover:scale-105 transition-transform`}>
                    <IconComp className="w-5 h-5" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h5 className="font-bold text-xs sm:text-sm text-slate-900 group-hover:text-emerald-950 font-['Outfit']">
                        {opt.title}
                      </h5>
                      <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full border shrink-0 ${opt.badgeColor}`}>
                        {opt.badge}
                      </span>
                    </div>

                    <p className="text-[11px] text-slate-500 mt-1 leading-snug line-clamp-2">
                      {opt.description}
                    </p>

                    <div className="mt-2 flex items-center gap-1 text-[11px] font-bold text-emerald-700 group-hover:text-emerald-800">
                      <span>Chat on WhatsApp</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Or Custom Query Box */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-2.5">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
              Or Type Your Custom Message:
            </label>
            <form onSubmit={handleSendCustom} className="space-y-2">
              <input
                type="text"
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                placeholder="e.g. Hello Sir, what are the bus routes for Sohsarai?"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-slate-50 text-slate-900 placeholder:text-slate-400"
              />
              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs shadow-sm transition flex items-center justify-center gap-2 cursor-pointer active:scale-98"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Open WhatsApp with Custom Message</span>
              </button>
            </form>
          </div>

        </div>

        {/* Modal Footer with Direct Call option */}
        <div className="p-3.5 sm:p-4 bg-white border-t border-slate-200 shrink-0 flex items-center justify-between text-xs text-slate-600">
          <div className="flex items-center gap-1.5 text-[11px]">
            <PhoneCall className="w-3.5 h-3.5 text-emerald-700" />
            <span>Prefer a voice call?</span>
          </div>
          <a
            href={`tel:${SCHOOL_INFO.receptionistPhone || '8969940709'}`}
            className="font-bold text-red-700 hover:text-red-900 hover:underline text-[11px]"
          >
            Call +91 8969940709
          </a>
        </div>

      </div>
    </div>
  );
};
