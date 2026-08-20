import { useState, useEffect } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { 
  Menu, 
  X, 
  Film, 
  Download, 
  Send, 
  Sparkles,
  Layers,
  Briefcase,
  GraduationCap,
  Mail,
  User
} from 'lucide-react';

interface NavbarProps {
  onOpenResume: () => void;
}

export default function Navbar({ onOpenResume }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Track active section
      const sections = ['hero', 'about', 'skills', 'projects', 'experience', 'contact'];
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about', id: 'about', icon: User },
    { name: 'Skills', href: '#skills', id: 'skills', icon: Layers },
    { name: 'Projects', href: '#projects', id: 'projects', icon: Briefcase },
    { name: 'Education & Exp', href: '#experience', id: 'experience', icon: GraduationCap },
    { name: 'Contact', href: '#contact', id: 'contact', icon: Mail },
  ];

  return (
    <header 
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 ${
        isScrolled 
          ? 'bg-[#0A0A0A]/95 backdrop-blur-md border-b border-[#1A1A1A] py-3.5 shadow-xl shadow-black/60' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a 
            id="brand-logo-link"
            href="#hero" 
            className="flex items-center gap-3 group cursor-pointer"
          >
            <div className="w-10 h-10 bg-[#F27D26] text-black font-black flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <Film className="w-5 h-5 text-black" />
            </div>
            <div>
              <div className="font-display font-black text-lg text-white uppercase tracking-tight group-hover:text-[#F27D26] transition-colors flex items-center gap-2">
                {PERSONAL_INFO.name}
                <span className="inline-block w-2 h-2 rounded-full bg-[#F27D26] animate-pulse" title="Available for projects"></span>
              </div>
              <p className="text-[10px] font-mono text-[#F27D26] uppercase tracking-[0.25em]">Video Editor & Designer</p>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link, idx) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  id={`nav-link-${link.id}`}
                  href={link.href}
                  className={`px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider transition-all ${
                    isActive 
                      ? 'text-[#F27D26] border-b-2 border-[#F27D26] bg-white/5' 
                      : 'text-neutral-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span className="text-[10px] font-mono text-neutral-500 mr-1.5">0{idx + 1}.</span>
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            <button
              id="nav-resume-button"
              onClick={onOpenResume}
              className="px-4 py-2 border border-white/20 text-white font-bold uppercase text-xs hover:bg-white/10 hover:border-white/40 transition-colors flex items-center gap-1.5 cursor-pointer"
              title="View & Download Resume"
            >
              <Download className="w-3.5 h-3.5 text-[#F27D26]" />
              Resume
            </button>
            <a
              id="nav-hire-button"
              href="#contact"
              className="px-5 py-2 bg-white text-black font-bold uppercase text-xs hover:bg-[#F27D26] hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer shadow-md"
            >
              <Send className="w-3.5 h-3.5" />
              Hire Me
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              id="mobile-resume-quick-btn"
              onClick={onOpenResume}
              className="p-2 text-xs font-semibold text-white bg-[#141414] border border-white/10"
              title="Resume"
            >
              <Download className="w-4 h-4 text-[#F27D26]" />
            </button>
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-white hover:text-[#F27D26] bg-[#141414] border border-white/10 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div 
          id="mobile-menu-drawer"
          className="md:hidden bg-[#0A0A0A]/95 backdrop-blur-xl border-b border-[#1A1A1A] px-4 pt-3 pb-6 space-y-2 mt-2 shadow-2xl animate-in fade-in slide-in-from-top-4 duration-200"
        >
          <div className="space-y-1">
            {navLinks.map((link, idx) => {
              const Icon = link.icon;
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  id={`mobile-nav-${link.id}`}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition-all ${
                    isActive 
                      ? 'text-[#F27D26] bg-[#F27D26]/10 border-l-4 border-[#F27D26]' 
                      : 'text-neutral-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span className="font-mono text-[#666] text-[10px]">0{idx + 1}.</span>
                  <Icon className="w-4 h-4 text-[#F27D26]" />
                  {link.name}
                </a>
              );
            })}
          </div>

          <div className="pt-3 border-t border-[#1A1A1A] flex flex-col gap-2">
            <button
              id="mobile-view-resume-full"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="w-full py-2.5 px-4 text-xs font-bold uppercase tracking-wider text-white bg-[#141414] hover:bg-[#1A1A1A] border border-white/20 flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4 text-[#F27D26]" />
              Download / View Resume
            </button>
            <a
              id="mobile-hire-me-full"
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-2.5 px-4 text-xs font-bold uppercase tracking-wider text-black bg-[#F27D26] hover:bg-white flex items-center justify-center gap-2 transition-colors"
            >
              <Send className="w-4 h-4" />
              Contact & Hire Me
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
