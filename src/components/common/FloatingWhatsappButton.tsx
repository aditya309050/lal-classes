import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  X, 
  Send, 
  Sparkles, 
  PhoneCall, 
  CheckCircle, 
  RotateCcw, 
  GraduationCap, 
  Shield, 
  CreditCard, 
  Bus, 
  Clock, 
  Award, 
  Bot, 
  ExternalLink,
  ChevronRight,
  FileText
} from 'lucide-react';
import { getReceptionistWhatsappUrl } from '../../data/mockData';
import { useApp } from '../../context/AppContext';
import { ActiveView } from '../../types';
import { 
  FIXED_FAQ_LIST, 
  FixedFaqItem, 
  ChatMessage, 
  AiAction, 
  getAiResponseForQuery 
} from '../../data/aiChatbotData';

export const FloatingWhatsappButton: React.FC = () => {
  const navigate = useNavigate();
  const { setIsAdmissionModalOpen, setActiveView, setIsWhatsappModalOpen } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [customMsg, setCustomMsg] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Initial welcome message
  const initialMessages: ChatMessage[] = [
    {
      id: 'welcome-msg',
      sender: 'ai',
      timestamp: 'Just now',
      richContent: {
        title: 'Hello Sir! Welcome to School Reception Desk 🙏',
        badge: 'Instant Assistant',
        summary: 'How can we assist you today? Please choose your inquiry option below:',
        points: [
          '📝 1. Inquiry regarding Admission (Session 2026-27 for Class I to VIII)',
          '💳 2. Inquiry regarding School Fee Structure & Online Payment',
          '🎖️ 3. Inquiry regarding Sainik School & Military School (RMS) Batches',
          '🚌 4. Hostel living & bus transport across Bihar Sharif'
        ],
        note: 'Tap an inquiry option below to chat directly with our reception counter on WhatsApp:',
        actions: [
          { label: '📝 Inquiry regarding Admission', type: 'whatsapp', customMessage: 'Hello Sir, I have an inquiry regarding Admission for Session 2026-27 at Lal Classes Concept School. Please guide me.' },
          { label: '💳 Inquiry regarding Fee', type: 'whatsapp', customMessage: 'Hello Sir, I have an inquiry regarding School Fee Structure and Payment at Lal Classes Concept School. Please guide me.' },
          { label: '💬 All WhatsApp Options', type: 'action_view', view: 'open_whatsapp_modal' }
        ]
      }
    }
  ];

  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);

  // Auto-scroll when messages update or typing state changes
  useEffect(() => {
    if (isOpen) {
      chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, isOpen]);

  // Restart conversation
  const handleResetChat = () => {
    setMessages(initialMessages);
    setCustomMsg('');
    setIsTyping(false);
  };

  // Render icon corresponding to fixed question item
  const renderIcon = (iconName: string) => {
    const iconClass = "w-4 h-4 text-emerald-700 shrink-0";
    switch (iconName) {
      case 'GraduationCap': return <GraduationCap className={iconClass} />;
      case 'Shield': return <Shield className={iconClass} />;
      case 'CreditCard': return <CreditCard className={iconClass} />;
      case 'Bus': return <Bus className={iconClass} />;
      case 'Clock': return <Clock className={iconClass} />;
      case 'Award': return <Award className={iconClass} />;
      case 'PhoneCall': return <PhoneCall className={iconClass} />;
      default: return <Sparkles className={iconClass} />;
    }
  };

  // Trigger question selection
  const handleSelectFaq = (faq: FixedFaqItem) => {
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: faq.question,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    setTimeout(() => {
      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        richContent: faq.response
      };
      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
    }, 450);
  };

  // Handle custom typed input
  const handleSendMessage = () => {
    if (!customMsg.trim()) return;

    const query = customMsg.trim();
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setCustomMsg('');
    setIsTyping(true);

    setTimeout(() => {
      const response = getAiResponseForQuery(query);
      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        richContent: response
      };
      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
    }, 500);
  };

  // Handle Action Button Clicks
  const handleActionClick = (action: AiAction) => {
    switch (action.type) {
      case 'admission_modal':
        setIsAdmissionModalOpen(true);
        break;
      case 'action_view':
        if (action.view === 'open_whatsapp_modal') {
          setIsWhatsappModalOpen(true);
        } else if (action.view) {
          const routeMap: Record<string, string> = {
            home: '/',
            about: '/about',
            courses: '/courses',
            admissions: '/admissions',
            results: '/results',
            downloads: '/downloads',
            notices: '/notices',
            gallery: '/gallery',
            complain: '/complain',
            contact: '/contact',
            'quick-fee': '/quick-fee',
            'student-portal': '/portal'
          };
          setActiveView(action.view as ActiveView);
          const targetPath = routeMap[action.view] || '/';
          navigate(targetPath);
          setIsOpen(false);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        break;
      case 'whatsapp':
        window.open(getReceptionistWhatsappUrl(action.customMessage), '_blank');
        break;
      case 'call':
        window.open(action.phone ? `tel:${action.phone}` : 'tel:+918969940709', '_self');
        break;
      case 'download':
        if (action.url) {
          window.open(action.url, '_blank');
        }
        break;
      default:
        break;
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end select-none font-sans">
      
      {/* Quick Chat Popup Card */}
      {isOpen && (
        <div className="mb-3 w-[92vw] sm:w-[420px] max-w-[420px] h-[580px] max-h-[85vh] bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-200">
          
          {/* Card Header (WhatsApp Deep Emerald Green) */}
          <div className="bg-[#075E54] text-white p-3.5 sm:p-4 relative shrink-0 shadow-md">
            
            {/* Header Action Controls */}
            <div className="absolute top-3.5 right-3.5 flex items-center gap-1">
              <button
                onClick={handleResetChat}
                className="p-1.5 text-emerald-100 hover:text-white rounded-full hover:bg-white/10 transition cursor-pointer"
                title="Restart conversation"
                aria-label="Restart conversation"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-white/80 hover:text-white rounded-full hover:bg-white/10 transition cursor-pointer"
                aria-label="Close"
                title="Close chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center space-x-3 pr-16">
              <div className="relative">
                <div className="w-11 h-11 rounded-full bg-emerald-50 border-2 border-emerald-300 flex items-center justify-center text-emerald-800 font-black shadow-md overflow-hidden">
                  <img 
                    src="/live-assets/logo.webp" 
                    alt="Lal Classes" 
                    className="w-9 h-9 object-contain"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                  <span className="text-xs font-black">LC</span>
                </div>
                {/* Active green beacon */}
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-[#075E54] rounded-full"></span>
              </div>

              <div>
                <h4 className="font-bold text-sm text-white font-['Outfit'] flex items-center gap-1.5">
                  <span>School Reception AI Desk</span>
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-300 fill-emerald-300/20" />
                </h4>
                <p className="text-[11px] text-emerald-100 font-medium leading-tight">
                  Lal Classes Concept School • 24x7 Assistant
                </p>
                <p className="text-[11px] text-amber-200 font-bold mt-0.5">
                  WhatsApp: +91 8969940709
                </p>
              </div>
            </div>

            {/* Quick Banner */}
            <div className="mt-2.5 bg-emerald-900/50 backdrop-blur-xs px-2.5 py-1 rounded-lg flex items-center justify-between text-[11px] text-emerald-100/95 font-medium border border-emerald-700/40">
              <span className="flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-300" /> Instant AI Answers Available
              </span>
              <span className="text-emerald-200 text-[10px]">
                Desk: 07:00 AM – 08:00 PM
              </span>
            </div>
          </div>

          {/* Chat Messages Body Area */}
          <div className="flex-1 p-3.5 overflow-y-auto bg-slate-100 space-y-3.5 text-xs text-slate-800 scroll-smooth">
            
            {/* Messages Loop */}
            {messages.map((msg, index) => (
              <div 
                key={msg.id} 
                ref={index === messages.length - 1 ? chatBottomRef : undefined}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'} space-y-1`}
              >
                {/* User Message Bubble */}
                {msg.sender === 'user' ? (
                  <div className="max-w-[85%] bg-[#075E54] text-white px-3.5 py-2.5 rounded-2xl rounded-tr-xs shadow-md">
                    <p className="text-xs font-medium leading-relaxed">{msg.text}</p>
                    <span className="block text-[10px] text-emerald-200/80 text-right mt-1">
                      {msg.timestamp}
                    </span>
                  </div>
                ) : (
                  /* AI Response Bubble */
                  <div className="max-w-[96%] bg-white rounded-2xl rounded-tl-xs p-3.5 border border-slate-200 shadow-sm space-y-2.5">
                    
                    {/* Header of AI message */}
                    <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2">
                      <div className="flex items-center gap-1.5">
                        <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-800">
                          <Bot className="w-3 h-3" />
                        </div>
                        <span className="font-bold text-[11px] text-slate-900">
                          Reception AI Desk
                        </span>
                      </div>
                      {msg.richContent?.badge && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                          {msg.richContent.badge}
                        </span>
                      )}
                    </div>

                    {/* Title & Summary */}
                    {msg.richContent?.title && (
                      <h5 className="font-bold text-xs text-slate-900 font-['Outfit'] text-emerald-950">
                        {msg.richContent.title}
                      </h5>
                    )}
                    {msg.richContent?.summary && (
                      <p className="text-[11.5px] text-slate-600 leading-relaxed">
                        {msg.richContent.summary}
                      </p>
                    )}

                    {/* Bullet Points */}
                    {msg.richContent?.points && msg.richContent.points.length > 0 && (
                      <div className="space-y-1.5 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                        {msg.richContent.points.map((pt, pIdx) => (
                          <div key={pIdx} className="flex items-start gap-1.5 text-[11px] text-slate-700 leading-snug">
                            <span className="text-emerald-600 font-bold shrink-0 mt-0.5">•</span>
                            <span>{pt}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Helper Note */}
                    {msg.richContent?.note && (
                      <p className="text-[10.5px] text-slate-500 italic bg-amber-50/60 p-2 rounded-lg border border-amber-100/70">
                        💡 {msg.richContent.note}
                      </p>
                    )}

                    {/* Interactive Action Buttons */}
                    {msg.richContent?.actions && msg.richContent.actions.length > 0 && (
                      <div className="pt-1 flex flex-wrap gap-1.5">
                        {msg.richContent.actions.map((act, aIdx) => (
                          <button
                            key={aIdx}
                            onClick={() => handleActionClick(act)}
                            className="px-2.5 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-900 text-[11px] font-bold transition flex items-center gap-1 shadow-2xs hover:shadow cursor-pointer active:scale-98"
                          >
                            <span>{act.label}</span>
                            <ExternalLink className="w-2.5 h-2.5 text-emerald-700" />
                          </button>
                        ))}
                      </div>
                    )}

                    <span className="block text-[9.5px] text-slate-400 text-right pt-0.5">
                      {msg.timestamp}
                    </span>
                  </div>
                )}
              </div>
            ))}

            {/* AI Typing Indicator */}
            {isTyping && (
              <div 
                ref={chatBottomRef}
                className="flex items-center space-x-2 bg-white px-3 py-2 rounded-2xl rounded-tl-xs border border-slate-200 shadow-2xs w-fit"
              >
                <Bot className="w-3.5 h-3.5 text-emerald-700 animate-pulse" />
                <div className="flex space-x-1">
                  <div className="w-1.5 h-1.5 bg-emerald-600 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                  <div className="w-1.5 h-1.5 bg-emerald-600 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                  <div className="w-1.5 h-1.5 bg-emerald-600 rounded-full animate-bounce"></div>
                </div>
                <span className="text-[10px] text-slate-500 font-medium ml-1">AI Receptionist is preparing response...</span>
              </div>
            )}

            {/* Initial Menu View when chat just started */}
            {messages.length <= 1 && (
              <div className="pt-1 space-y-1.5">
                <div className="flex items-center justify-between pb-1">
                  <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-emerald-600" />
                    Quick Inquiry Topics:
                  </span>
                  <span className="text-[10px] text-slate-400 font-medium">Tap to ask</span>
                </div>

                <div className="grid grid-cols-1 gap-1.5">
                  {FIXED_FAQ_LIST.map((faq) => (
                    <button
                      key={faq.id}
                      onClick={() => handleSelectFaq(faq)}
                      disabled={isTyping}
                      className="w-full text-left px-3 py-2 rounded-xl bg-white hover:bg-emerald-50 hover:border-emerald-300 border border-slate-200 text-xs font-semibold text-slate-800 hover:text-emerald-950 transition flex items-center justify-between group shadow-2xs cursor-pointer active:scale-98 disabled:opacity-50"
                    >
                      <div className="flex items-center gap-2">
                        {renderIcon(faq.icon)}
                        <span className="line-clamp-1">{faq.shortLabel}</span>
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-700 group-hover:translate-x-0.5 transition shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Follow-up suggestions when conversation is in progress */}
            {messages.length > 1 && !isTyping && (
              <div className="pt-2">
                <p className="text-[10.5px] font-bold text-slate-500 mb-1.5 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-amber-500" /> Ask another question:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {FIXED_FAQ_LIST.map((faq) => (
                    <button
                      key={faq.id}
                      onClick={() => handleSelectFaq(faq)}
                      className="px-2.5 py-1 rounded-full bg-white hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 text-[11px] font-medium text-slate-700 hover:text-emerald-900 transition shadow-2xs cursor-pointer active:scale-95 flex items-center gap-1"
                    >
                      {renderIcon(faq.icon)}
                      <span>{faq.shortLabel.split('&')[0].trim()}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* Bottom Chat Input Form */}
          <div className="p-3 bg-white border-t border-slate-200 shrink-0">
            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder="Type your question here (e.g. fee, admission)..."
                value={customMsg}
                onChange={(e) => setCustomMsg(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSendMessage();
                }}
                disabled={isTyping}
                className="flex-1 bg-slate-50 border border-slate-300 focus:border-emerald-500 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-emerald-500/20 focus:outline-hidden disabled:bg-slate-100"
              />
              <button
                onClick={handleSendMessage}
                disabled={!customMsg.trim() || isTyping}
                className="px-3.5 py-2 rounded-xl bg-[#25D366] hover:bg-[#20ba59] disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-bold text-xs shadow-md transition flex items-center justify-center cursor-pointer active:scale-95"
                title="Send query"
                aria-label="Send query"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>

            {/* Direct WhatsApp Callout ribbon */}
            <div className="mt-2 flex items-center justify-between text-[10px] text-slate-500 pt-1.5 border-t border-slate-100">
              <span className="flex items-center gap-1">
                Helpline: <b className="text-slate-800">+91 8969940709</b>
              </span>
              <button
                onClick={() => setIsWhatsappModalOpen(true)}
                className="text-emerald-700 hover:text-emerald-800 font-bold hover:underline flex items-center gap-0.5 cursor-pointer"
              >
                Choose Inquiry Option ↗
              </button>
            </div>
          </div>

        </div>
      )}

      {/* Floating Main Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group relative flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white shadow-2xl hover:shadow-emerald-500/40 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer border-2 border-white"
        aria-label="Open AI School Reception Desk"
        title="Open AI Reception Desk & WhatsApp (+91 8969940709)"
      >
        {/* Pulsing ping badge */}
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500 border border-white"></span>
        </span>

        {/* WhatsApp Icon */}
        <svg 
          className="w-6 h-6 fill-current text-white shrink-0" 
          viewBox="0 0 24 24"
        >
          <path d="M12.031 2C6.495 2 2 6.494 2 12.029c0 1.942.555 3.754 1.517 5.292L2 22l4.821-1.479a9.98 9.98 0 005.21 1.487h.004c5.534 0 10.029-4.495 10.029-10.03 0-2.678-1.042-5.198-2.936-7.091A9.97 9.97 0 0012.031 2zm0 18.256c-1.636 0-3.238-.439-4.633-1.272l-.332-.198-3.447 1.057 1.077-3.359-.217-.346a8.212 8.212 0 01-1.264-4.409c0-4.549 3.702-8.251 8.255-8.251 2.203 0 4.275.859 5.834 2.417a8.204 8.204 0 012.416 5.833c0 4.551-3.703 8.254-8.255 8.254zm4.529-6.182c-.248-.124-1.469-.725-1.696-.807-.228-.083-.394-.124-.56.124-.166.248-.642.807-.787.973-.145.166-.29.186-.538.062-.248-.124-1.048-.387-1.996-1.233-.738-.658-1.236-1.472-1.381-1.72-.145-.248-.016-.382.108-.506.112-.111.248-.29.373-.435.124-.145.166-.248.248-.415.083-.166.041-.311-.021-.435-.062-.124-.56-1.35-.767-1.847-.202-.486-.407-.42-.56-.428l-.477-.008c-.166 0-.435.062-.663.311-.228.248-.871.851-.871 2.074 0 1.224.891 2.406 1.015 2.572.124.166 1.754 2.678 4.25 3.754.594.256 1.058.41 1.42.525.597.19 1.14.163 1.569.099.478-.072 1.469-.601 1.676-1.182.207-.581.207-1.078.145-1.182-.062-.104-.228-.166-.476-.29z" />
        </svg>

        <div className="flex flex-col text-left">
          <span className="text-[10px] uppercase font-black tracking-wider text-emerald-100 leading-none flex items-center gap-1">
            <Sparkles className="w-2.5 h-2.5 text-amber-300" /> AI Reception Desk
          </span>
          <span className="text-xs font-black tracking-tight leading-none mt-0.5">
            Instant Help & WhatsApp
          </span>
        </div>
      </button>

    </div>
  );
};
