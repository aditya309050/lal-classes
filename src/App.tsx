import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/public/Hero';
import { AboutSection } from './components/public/AboutSection';
import { CoursesSection } from './components/public/CoursesSection';
import { AdmissionSection } from './components/public/AdmissionSection';
import { ResultsSection } from './components/public/ResultsSection';
import { DownloadsSection } from './components/public/DownloadsSection';
import { GallerySection } from './components/public/GallerySection';
import { NoticeSection } from './components/public/NoticeSection';
import { ComplainSection } from './components/public/ComplainSection';
import { ContactSection } from './components/public/ContactSection';
import { QuickFeePay } from './components/public/QuickFeePay';
import { StudentPortal } from './components/portal/StudentPortal';
import { AdmissionFormModal } from './components/public/AdmissionFormModal';
import { ImageLightboxModal } from './components/common/ImageLightboxModal';
import { RazorpayModal } from './components/common/RazorpayModal';
import { ReceiptModal } from './components/common/ReceiptModal';
import { WhatsappInquiryModal } from './components/common/WhatsappInquiryModal';
import { FloatingWhatsappButton } from './components/common/FloatingWhatsappButton';
import { CheckCircle2 } from 'lucide-react';

// Scroll to top automatically when route changes
const ScrollToTopOnRoute: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
};

// Sync router pathname with activeView state in AppContext
const SyncActiveView: React.FC = () => {
  const { setActiveView } = useApp();
  const location = useLocation();

  useEffect(() => {
    const p = location.pathname.toLowerCase();
    if (p === '/') setActiveView('home');
    else if (p.startsWith('/about')) setActiveView('about');
    else if (p.startsWith('/courses') || p.startsWith('/classes')) setActiveView('courses');
    else if (p.startsWith('/admission')) setActiveView('admissions');
    else if (p.startsWith('/result')) setActiveView('results');
    else if (p.startsWith('/download')) setActiveView('downloads');
    else if (p.startsWith('/notice')) setActiveView('notices');
    else if (p.startsWith('/gallery')) setActiveView('gallery');
    else if (p.startsWith('/complain') || p.startsWith('/grievance')) setActiveView('complain');
    else if (p.startsWith('/contact')) setActiveView('contact');
    else if (p.startsWith('/quick-fee') || p.startsWith('/pay-fee') || p.startsWith('/fee')) setActiveView('quick-fee');
    else if (p.startsWith('/portal') || p.startsWith('/student')) setActiveView('student-portal');
  }, [location.pathname, setActiveView]);

  return null;
};

const MainContent: React.FC = () => {
  const { toastMessage } = useApp();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-red-700 selection:text-white">
      <ScrollToTopOnRoute />
      <SyncActiveView />

      {/* Global Navigation matching lalclasses.com */}
      <Navbar />

      {/* Main View Declarative Router */}
      <main className="flex-1">
        <Routes>
          {/* Home Page: Full institutional landing flow */}
          <Route
            path="/"
            element={
              <>
                <Hero />
                <AboutSection />
                <CoursesSection />
                <AdmissionSection />
                <ResultsSection />
                <DownloadsSection />
                <GallerySection />
                <NoticeSection />
                <ContactSection />
              </>
            }
          />

          {/* Dedicated Shareable URLs */}
          <Route
            path="/admissions"
            element={
              <div className="py-6">
                <AdmissionSection />
              </div>
            }
          />
          <Route path="/admission" element={<Navigate to="/admissions" replace />} />

          <Route
            path="/results"
            element={
              <div className="py-6">
                <ResultsSection />
              </div>
            }
          />
          <Route path="/result" element={<Navigate to="/results" replace />} />

          <Route
            path="/portal"
            element={
              <div className="py-6">
                <StudentPortal isHome={false} />
              </div>
            }
          />
          <Route path="/student-portal" element={<Navigate to="/portal" replace />} />
          <Route path="/student" element={<Navigate to="/portal" replace />} />

          <Route
            path="/courses"
            element={
              <div className="py-6">
                <CoursesSection />
              </div>
            }
          />
          <Route path="/classes" element={<Navigate to="/courses" replace />} />

          <Route
            path="/about"
            element={
              <div className="py-6">
                <AboutSection />
              </div>
            }
          />
          <Route path="/about-us" element={<Navigate to="/about" replace />} />

          <Route
            path="/downloads"
            element={
              <div className="py-6">
                <DownloadsSection />
              </div>
            }
          />

          <Route
            path="/notices"
            element={
              <div className="py-6">
                <NoticeSection />
              </div>
            }
          />
          <Route path="/notice" element={<Navigate to="/notices" replace />} />

          <Route
            path="/gallery"
            element={
              <div className="py-6">
                <GallerySection />
              </div>
            }
          />

          <Route
            path="/complain"
            element={
              <div className="py-6">
                <ComplainSection />
              </div>
            }
          />
          <Route path="/grievance" element={<Navigate to="/complain" replace />} />

          <Route
            path="/contact"
            element={
              <div className="py-6">
                <ContactSection />
              </div>
            }
          />

          <Route
            path="/quick-fee"
            element={
              <div className="py-6">
                <QuickFeePay />
              </div>
            }
          />
          <Route path="/pay-fee" element={<Navigate to="/quick-fee" replace />} />
          <Route path="/fees" element={<Navigate to="/quick-fee" replace />} />

          {/* Catch-all fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {/* Global Modals */}
      <AdmissionFormModal />
      <ImageLightboxModal />
      <RazorpayModal />
      <ReceiptModal />
      <WhatsappInquiryModal />

      {/* Floating Receptionist WhatsApp Action Button */}
      <FloatingWhatsappButton />

      {/* Floating Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-24 right-6 z-50 animate-bounce">
          <div className="flex items-center space-x-3 px-4 py-3 rounded-xl bg-slate-900 text-white shadow-2xl text-xs font-bold border border-slate-700">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}

      {/* Global Footer */}
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <MainContent />
      </AppProvider>
    </BrowserRouter>
  );
}
