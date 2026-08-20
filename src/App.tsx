import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Timeline from './components/Timeline';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';
import Toast from './components/Toast';

export default function App() {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage((prev) => (prev === message ? null : prev));
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F0F0F0] selection:bg-[#F27D26] selection:text-white flex flex-col">
      {/* Top Navbar */}
      <Navbar onOpenResume={() => setIsResumeModalOpen(true)} />

      {/* Main Sections */}
      <main className="flex-1">
        {/* 1. Hero Section */}
        <Hero onOpenResume={() => setIsResumeModalOpen(true)} />

        {/* 2. About Section */}
        <About onOpenResume={() => setIsResumeModalOpen(true)} />

        {/* 3. Skills Section */}
        <Skills />

        {/* 4. Projects Section */}
        <Projects />

        {/* 5. Education, Certifications & Experience */}
        <Timeline />

        {/* 6. Contact Section */}
        <Contact onShowToast={showToast} />
      </main>

      {/* 7. Footer */}
      <Footer onOpenResume={() => setIsResumeModalOpen(true)} />

      {/* Full Resume View & Download Modal */}
      <ResumeModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
        onShowToast={showToast}
      />

      {/* Interactive Toast Notification */}
      <Toast
        message={toastMessage}
        onClose={() => setToastMessage(null)}
      />
    </div>
  );
}
