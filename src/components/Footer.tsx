import { PERSONAL_INFO } from '../data/portfolioData';
import { 
  Film, 
  Linkedin, 
  Instagram, 
  Github, 
  Mail, 
  ArrowUp, 
  Heart,
  Sparkles
} from 'lucide-react';

interface FooterProps {
  onOpenResume: () => void;
}

export default function Footer({ onOpenResume }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer id="main-footer" className="bg-[#0A0A0A] border-t border-[#1A1A1A] pt-16 pb-12 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center justify-between">
          
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-[#F27D26] flex items-center justify-center text-black font-black">
                <Film className="w-4 h-4" />
              </div>
              <span className="font-display font-black text-xl text-white uppercase tracking-wider">
                {PERSONAL_INFO.name}
              </span>
            </div>
            <p className="text-xs text-gray-400 max-w-sm leading-relaxed font-mono uppercase">
              Video Editor • Graphic Designer • AI Creator based in Coimbatore. Specializing in high-engagement storytelling and digital brand experiences.
            </p>
          </div>

          {/* Quick Nav Col */}
          <div className="md:col-span-4 flex flex-wrap items-center gap-4 text-xs font-mono uppercase tracking-wider">
            {navLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                className="text-gray-400 hover:text-[#F27D26] transition-colors"
              >
                {link.name}
              </a>
            ))}
            <button
              onClick={onOpenResume}
              className="text-[#F27D26] hover:underline transition-colors font-bold cursor-pointer"
            >
              Resume
            </button>
          </div>

          {/* Social Icons & Back to Top */}
          <div className="md:col-span-3 flex items-center md:justify-end gap-2">
            <a
              id="footer-linkedin-link"
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              className="w-8 h-8 bg-[#141414] hover:bg-[#F27D26] hover:text-black border border-white/10 text-gray-300 flex items-center justify-center transition-all"
              title="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            <a
              id="footer-instagram-link"
              href={PERSONAL_INFO.instagram}
              target="_blank"
              rel="noreferrer"
              className="w-8 h-8 bg-[#141414] hover:bg-[#F27D26] hover:text-black border border-white/10 text-gray-300 flex items-center justify-center transition-all"
              title="Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>

            <a
              id="footer-github-link"
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noreferrer"
              className="w-8 h-8 bg-[#141414] hover:bg-[#F27D26] hover:text-black border border-white/10 text-gray-300 flex items-center justify-center transition-all"
              title="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>

            <button
              id="back-to-top-btn"
              onClick={scrollToTop}
              className="w-8 h-8 bg-white hover:bg-[#F27D26] hover:text-white text-black flex items-center justify-center transition-all cursor-pointer ml-2"
              title="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Bottom Copyright Divider */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-gray-500 uppercase tracking-wider">
          <p>© {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            <span>Visual Storytelling & Creative AI Portfolio</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
