import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Award, 
  ShieldCheck, 
  FileText, 
  Clock,
  ArrowUp,
  Sparkles,
  ChevronRight,
  GraduationCap,
  Building2,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';
import { ActiveView } from '../../types';
import { SCHOOL_INFO } from '../../data/mockData';

export const Footer: React.FC = () => {
  const navigate = useNavigate();
  const { setActiveView, setIsAdmissionModalOpen, setIsWhatsappModalOpen, isDbConnected, backendProvider } = useApp();

  const routeMap: Record<ActiveView, string> = {
    'home': '/',
    'about': '/about',
    'courses': '/courses',
    'admissions': '/admissions',
    'results': '/results',
    'downloads': '/downloads',
    'notices': '/notices',
    'gallery': '/gallery',
    'complain': '/complain',
    'contact': '/contact',
    'quick-fee': '/quick-fee',
    'student-portal': '/portal',
    'admin-portal': '/portal'
  };

  const handleNav = (view: ActiveView, sectionId?: string) => {
    setActiveView(view);
    const targetPath = routeMap[view] || '/';
    navigate(targetPath);

    if (sectionId && targetPath === '/') {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#150406] text-slate-300 text-xs border-t-2 border-[#800000] font-sans overflow-hidden">
      
      {/* Background Architectural Watermark / Subtle Glow */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-5"
        style={{
          backgroundImage: 'radial-gradient(circle at 80% 20%, #ff4d4d 0%, transparent 40%), radial-gradient(circle at 10% 80%, #d4af37 0%, transparent 35%)'
        }}
      />

      {/* TIER 1: Official Institutional Statutory Accreditations Banner */}
      <div className="relative border-b border-white/10 bg-[#1f070a]/90 backdrop-blur-xs px-4 sm:px-8 lg:px-12 py-4">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-4">
          
          <div className="flex items-center gap-3 text-center lg:text-left">
            <div className="w-9 h-9 rounded-xl bg-amber-400/15 border border-amber-400/30 text-amber-300 flex items-center justify-center shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-amber-300/90 block">
                Official Government Recognition & Trust
              </span>
              <p className="text-xs sm:text-[13px] font-bold text-white tracking-tight">
                Affiliated to Education Department of Bihar (Class I – VIII) • Under "{SCHOOL_INFO.trust}"
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-[11px]">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-slate-200">
              <span className="text-slate-400 font-medium">UDISE Code:</span>
              <strong className="text-amber-300 font-mono font-bold tracking-wider">{SCHOOL_INFO.udiseCode}</strong>
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-slate-200">
              <span className="text-slate-400 font-medium">Reg. No:</span>
              <strong className="text-slate-100 font-mono font-bold tracking-wider">{SCHOOL_INFO.registrationNo}</strong>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-950/60 border border-emerald-600/40 text-emerald-300 font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Verified Institution</span>
            </div>
          </div>

        </div>
      </div>

      {/* TIER 2: Main Institutional Footer Directory */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          
          {/* Column 1: School Identity & Pedagogy (4 Cols) */}
          <div className="lg:col-span-4 space-y-4">
            
            <div className="flex items-center space-x-3.5">
              <div className="w-13 h-13 rounded-2xl bg-white p-1.5 flex items-center justify-center shrink-0 shadow-md border border-amber-400/40">
                <img 
                  src="/live-assets/logo.webp" 
                  alt="Lal Classes Concept School" 
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-black text-white font-['Outfit'] tracking-tight leading-snug">
                  LAL CLASSES CONCEPT SCHOOL
                </h3>
                <p className="text-[11px] font-black tracking-wide text-amber-400 uppercase mt-0.5">
                  A Centre of Results Makers......!
                </p>
                <p className="text-[10px] text-slate-400 font-medium">
                  IIT/PMT Foundation School • Bihar Sharif (Nalanda)
                </p>
              </div>
            </div>

            <p className="text-slate-300/80 text-xs leading-relaxed text-justify pr-2">
              Founded and guided by Director Devendra Prasad (Devi Lal), Lal Classes Concept School is Bihar Sharif’s premier institution specializing in comprehensive CBSE academic schooling alongside rigorous entrance coaching for Sainik School Nalanda/Gopalganj, Rashtriya Military Schools (RMS), and Ramakrishna Mission Vidyapith.
            </p>

            {/* Leadership & Stat ribbon */}
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1 text-[11px]">
              <div className="flex items-center justify-between text-slate-300">
                <span className="text-slate-400">Founder & Director:</span>
                <b className="text-white font-bold">{SCHOOL_INFO.principal}</b>
              </div>
              <div className="flex items-center justify-between text-slate-300">
                <span className="text-slate-400">Track Record:</span>
                <span className="text-amber-300 font-bold">AIR 1 & Top Selections in Sainik/RMS</span>
              </div>
            </div>

            {/* Social / Connect icons */}
            <div className="pt-1 flex items-center gap-2">
              <a 
                href={SCHOOL_INFO.facebook} 
                target="_blank" 
                rel="noreferrer"
                className="px-3 py-1.5 rounded-lg bg-blue-600/20 hover:bg-blue-600 text-blue-300 hover:text-white border border-blue-500/30 transition text-xs font-bold"
                title="Official Facebook Page"
              >
                Facebook
              </a>
              <a 
                href={SCHOOL_INFO.twitter} 
                target="_blank" 
                rel="noreferrer"
                className="px-3 py-1.5 rounded-lg bg-sky-500/20 hover:bg-sky-500 text-sky-300 hover:text-white border border-sky-400/30 transition text-xs font-bold"
                title="Official Twitter / X"
              >
                Twitter / X
              </a>
              <button 
                onClick={() => setIsWhatsappModalOpen(true)}
                className="px-3 py-1.5 rounded-lg bg-emerald-600/20 hover:bg-emerald-600 text-emerald-300 hover:text-white border border-emerald-500/30 transition text-xs font-bold cursor-pointer"
                title="WhatsApp Reception Desk"
              >
                WhatsApp Desk
              </button>
            </div>

          </div>

          {/* Column 2: Specialized Programs & Wings (3 Cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-amber-300 border-b border-white/10 pb-2">
              Academic & Entrance Wings
            </h4>

            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => handleNav('courses', 'courses-section')}
                  className="w-full text-left group flex items-start gap-2 text-slate-300 hover:text-white transition"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-amber-400/80 shrink-0 mt-0.5 group-hover:translate-x-1 transition-transform" />
                  <div>
                    <span className="font-bold block text-white group-hover:text-amber-300 transition-colors">
                      Sainik School Preparation
                    </span>
                    <span className="text-[11px] text-slate-400">AISSEE Class VI Target Batch (Daily OMR Tests)</span>
                  </div>
                </button>
              </li>

              <li>
                <button
                  onClick={() => handleNav('courses', 'courses-section')}
                  className="w-full text-left group flex items-start gap-2 text-slate-300 hover:text-white transition"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-amber-400/80 shrink-0 mt-0.5 group-hover:translate-x-1 transition-transform" />
                  <div>
                    <span className="font-bold block text-white group-hover:text-amber-300 transition-colors">
                      Military School (RMS) CET
                    </span>
                    <span className="text-[11px] text-slate-400">Chail, Ajmer, Belgaum, Bengaluru & Dholpur</span>
                  </div>
                </button>
              </li>

              <li>
                <button
                  onClick={() => handleNav('courses', 'courses-section')}
                  className="w-full text-left group flex items-start gap-2 text-slate-300 hover:text-white transition"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-amber-400/80 shrink-0 mt-0.5 group-hover:translate-x-1 transition-transform" />
                  <div>
                    <span className="font-bold block text-white group-hover:text-amber-300 transition-colors">
                      Ramakrishna Mission Vidyapith
                    </span>
                    <span className="text-[11px] text-slate-400">Deoghar, Purulia & Narendrapur Entrance</span>
                  </div>
                </button>
              </li>

              <li>
                <button
                  onClick={() => handleNav('courses', 'courses-section')}
                  className="w-full text-left group flex items-start gap-2 text-slate-300 hover:text-white transition"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-amber-400/80 shrink-0 mt-0.5 group-hover:translate-x-1 transition-transform" />
                  <div>
                    <span className="font-bold block text-white group-hover:text-amber-300 transition-colors">
                      CBSE NCERT Curriculum
                    </span>
                    <span className="text-[11px] text-slate-400">Classes I to VIII • 07:00 AM – 02:30 PM Day Classes</span>
                  </div>
                </button>
              </li>

              <li>
                <button
                  onClick={() => handleNav('courses', 'courses-section')}
                  className="w-full text-left group flex items-start gap-2 text-slate-300 hover:text-white transition"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-amber-400/80 shrink-0 mt-0.5 group-hover:translate-x-1 transition-transform" />
                  <div>
                    <span className="font-bold block text-white group-hover:text-amber-300 transition-colors">
                      Vanasthali & Boarding Schools
                    </span>
                    <span className="text-[11px] text-slate-400">National residential institutions grooming</span>
                  </div>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Navigation & Portals (2 Cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-amber-300 border-b border-white/10 pb-2">
              Quick Links
            </h4>

            <ul className="space-y-1.5 text-xs text-slate-300">
              <li>
                <button 
                  onClick={() => handleNav('home')} 
                  className="hover:text-amber-300 transition flex items-center gap-1.5 cursor-pointer py-0.5"
                >
                  <span>Home</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('about', 'about-section')} 
                  className="hover:text-amber-300 transition flex items-center gap-1.5 cursor-pointer py-0.5"
                >
                  <span>About & Director's Desk</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('admissions', 'admissions-section')} 
                  className="hover:text-amber-300 transition flex items-center gap-1.5 cursor-pointer py-0.5"
                >
                  <span>Admission Notice 2026-27</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('results', 'results-section')} 
                  className="hover:text-amber-300 transition flex items-center gap-1.5 cursor-pointer py-0.5"
                >
                  <span>Entrance Results 2026</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('downloads', 'downloads-section')} 
                  className="hover:text-amber-300 transition flex items-center gap-1.5 cursor-pointer py-0.5"
                >
                  <span>Syllabus & Forms (PDF)</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('student-portal')} 
                  className="hover:text-amber-300 transition flex items-center gap-1.5 cursor-pointer py-0.5 font-semibold text-white"
                >
                  <span>Scholar / Parent Portal</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('quick-fee')} 
                  className="hover:text-amber-300 transition flex items-center gap-1.5 cursor-pointer py-0.5"
                >
                  <span>Quick Fee Payment</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('complain')} 
                  className="hover:text-amber-300 transition flex items-center gap-1.5 cursor-pointer py-0.5"
                >
                  <span>Grievance Redressal</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('gallery', 'gallery-section')} 
                  className="hover:text-amber-300 transition flex items-center gap-1.5 cursor-pointer py-0.5"
                >
                  <span>Campus Photo Gallery</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Campus Administration & Direct Helpdesk (3 Cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-black uppercase tracking-wider text-amber-300 border-b border-white/10 pb-2">
              Campus Administration
            </h4>

            <div className="space-y-3 text-xs">
              
              {/* Address */}
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <div className="text-slate-300 leading-relaxed">
                  <strong className="text-white block font-semibold">Campus Address:</strong>
                  <span>{SCHOOL_INFO.address}</span>
                </div>
              </div>

              {/* Routine Hours */}
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div className="text-slate-300">
                  <strong className="text-white block font-semibold">Academic & Office Routine:</strong>
                  <span>07:00 AM – 02:30 PM (Mon to Sat)</span>
                </div>
              </div>

              {/* Helplines */}
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <strong className="text-white block font-semibold">Helpline Numbers:</strong>
                  <a href={`tel:${SCHOOL_INFO.phone}`} className="text-slate-200 hover:text-amber-300 font-bold block font-mono">
                    {SCHOOL_INFO.phone}
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block font-semibold">Official Email:</strong>
                  <a href={`mailto:${SCHOOL_INFO.email}`} className="text-slate-300 hover:text-white block truncate">
                    {SCHOOL_INFO.email}
                  </a>
                </div>
              </div>

            </div>

            {/* Interactive WhatsApp Inquiry Card */}
            <div className="pt-2 space-y-2">
              <button
                onClick={() => setIsWhatsappModalOpen(true)}
                className="w-full py-2.5 px-3.5 rounded-xl bg-gradient-to-r from-[#25D366] to-[#128C7E] hover:from-[#20ba59] hover:to-[#0f7a6e] text-white font-bold text-xs shadow-md transition flex items-center justify-center gap-2 cursor-pointer active:scale-98"
              >
                <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24">
                  <path d="M12.031 2C6.495 2 2 6.494 2 12.029c0 1.942.555 3.754 1.517 5.292L2 22l4.821-1.479a9.98 9.98 0 005.21 1.487h.004c5.534 0 10.029-4.495 10.029-10.03 0-2.678-1.042-5.198-2.936-7.091A9.97 9.97 0 0012.031 2zm0 18.256c-1.636 0-3.238-.439-4.633-1.272l-.332-.198-3.447 1.057 1.077-3.359-.217-.346a8.212 8.212 0 01-1.264-4.409c0-4.549 3.702-8.251 8.255-8.251 2.203 0 4.275.859 5.834 2.417a8.204 8.204 0 012.416 5.833c0 4.551-3.703 8.254-8.255 8.254zm4.529-6.182c-.248-.124-1.469-.725-1.696-.807-.228-.083-.394-.124-.56.124-.166.248-.642.807-.787.973-.145.166-.29.186-.538.062-.248-.124-1.048-.387-1.996-1.233-.738-.658-1.236-1.472-1.381-1.72-.145-.248-.016-.382.108-.506.112-.111.248-.29.373-.435.124-.145.166-.248.248-.415.083-.166.041-.311-.021-.435-.062-.124-.56-1.35-.767-1.847-.202-.486-.407-.42-.56-.428l-.477-.008c-.166 0-.435.062-.663.311-.228.248-.871.851-.871 2.074 0 1.224.891 2.406 1.015 2.572.124.166 1.754 2.678 4.25 3.754.594.256 1.058.41 1.42.525.597.19 1.14.163 1.569.099.478-.072 1.469-.601 1.676-1.182.207-.581.207-1.078.145-1.182-.062-.104-.228-.166-.476-.29z" />
                </svg>
                <span>WhatsApp Reception Desk (+91 8969940709)</span>
              </button>

              <button
                onClick={() => setIsAdmissionModalOpen(true)}
                className="w-full py-2.5 px-3.5 rounded-xl bg-gradient-to-r from-red-700 to-red-800 hover:from-red-800 hover:to-red-900 text-white font-bold text-xs shadow-md transition flex items-center justify-center gap-1.5 cursor-pointer active:scale-98"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>Apply for Admission (2026-27)</span>
              </button>
            </div>

          </div>

        </div>
      </div>

      {/* TIER 3: Bottom Legal & Copyright Bar with Scroll to Top */}
      <div className="relative border-t border-white/10 bg-[#0d0203] px-4 sm:px-8 lg:px-12 py-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-400">
          
          <div className="text-center sm:text-left space-y-0.5">
            <p>
              &copy; {new Date().getFullYear()} <strong className="text-slate-200">Lal Classes Concept School</strong>. All rights reserved.
            </p>
            <p className="text-[10px] text-slate-500">
              Run by "{SCHOOL_INFO.trust}" • UDISE: {SCHOOL_INFO.udiseCode} • Reg No: {SCHOOL_INFO.registrationNo}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] bg-white/5 border border-white/10">
              <span className={`w-1.5 h-1.5 rounded-full ${isDbConnected ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
              <span className="text-slate-300 font-medium">
                {isDbConnected
                  ? backendProvider === 'payload'
                    ? 'Payload CMS Live'
                    : 'Cloud DB Active'
                  : 'Local Storage Mode'}
              </span>
            </span>

            <a 
              href="http://www.lalclasses.com" 
              target="_blank" 
              rel="noreferrer" 
              className="text-amber-400/90 hover:text-amber-300 transition hover:underline flex items-center gap-1"
            >
              <span>www.lalclasses.com</span>
              <ExternalLink className="w-3 h-3" />
            </a>

            <span className="text-white/20">|</span>

            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 text-slate-300 hover:text-white transition cursor-pointer group"
              title="Back to top"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5 text-amber-400 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>

        </div>
      </div>

    </footer>
  );
};
