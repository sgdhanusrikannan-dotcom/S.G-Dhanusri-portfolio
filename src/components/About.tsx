import { PERSONAL_INFO } from '../data/portfolioData';
import { 
  User, 
  Download, 
  Sparkles, 
  Palette, 
  Film, 
  Tv, 
  Award, 
  Globe, 
  Mail, 
  Phone, 
  MapPin, 
  CheckCircle,
  ExternalLink
} from 'lucide-react';

interface AboutProps {
  onOpenResume: () => void;
}

export default function About({ onOpenResume }: AboutProps) {
  const highlights = [
    {
      icon: Film,
      title: "Video Editing & Motion",
      description: "Crafting captivating YouTube videos, Instagram Reels, and promotional product advertisements with high retention."
    },
    {
      icon: Palette,
      title: "Graphic & Brand Design",
      description: "Designing high-conversion posters, logos, YouTube branding kits, and social media marketing creatives."
    },
    {
      icon: Sparkles,
      title: "AI Video & Storytelling",
      description: "Leveraging generative AI workflows to create animated explainer stories, custom B-roll, and synthetic voiceovers."
    },
    {
      icon: Tv,
      title: "Digital Marketing & Strategy",
      description: "Aligning visual aesthetics with digital marketing goals to maximize audience engagement and click-through rates."
    }
  ];

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0A0A0A] border-t border-[#1A1A1A] relative">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-white/10 pb-6 gap-4">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#666] block mb-1">
              01. Profile
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight font-display">
              About S.G. Dhanusri
            </h2>
          </div>
          <p className="text-gray-400 font-mono text-xs max-w-md uppercase tracking-wider">
            Video Editing • Graphic Design • AI Generation • Digital Media
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Bio Card with Artistic Flair border-l-4 */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-6 sm:p-8 bg-[#141414] border-l-4 border-[#F27D26] border-y border-r border-white/10 space-y-6 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10 text-7xl font-black italic select-none pointer-events-none">
                01
              </div>

              <div className="space-y-3">
                <h3 className="text-lg sm:text-xl font-bold uppercase tracking-wider text-white font-display">
                  Visual Editor & AI Media Designer
                </h3>
                <p className="text-gray-300 leading-relaxed text-sm sm:text-base font-normal">
                  {PERSONAL_INFO.summary}
                </p>
              </div>

              {/* Education & College Highlight */}
              <div className="p-4 bg-[#0A0A0A] border border-white/10 space-y-1.5">
                <div className="text-[10px] font-mono font-bold text-[#F27D26] uppercase tracking-widest">
                  Academic Focus
                </div>
                <div className="text-sm sm:text-base font-bold text-white uppercase font-display">
                  {PERSONAL_INFO.degree}
                </div>
                <div className="text-xs text-gray-400 font-mono flex items-center gap-2">
                  <span>{PERSONAL_INFO.college}</span>
                  <span>•</span>
                  <span>Coimbatore (2024 – 2027)</span>
                </div>
              </div>

              {/* Languages & Soft Skills */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="space-y-2">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#666] flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-[#F27D26]" /> Languages
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {PERSONAL_INFO.languages.map((lang, idx) => (
                      <span key={idx} className="px-2.5 py-1 bg-white/5 border border-white/10 text-[10px] font-mono uppercase text-gray-200">
                        {lang.name} <span className="text-[#F27D26]">({lang.proficiency})</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#666] flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-[#F27D26]" /> Core Strengths
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {PERSONAL_INFO.softSkills.slice(0, 4).map((skill, idx) => (
                      <span key={idx} className="px-2.5 py-1 bg-white/5 border border-white/10 text-[10px] font-mono uppercase text-gray-300">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-4 flex flex-wrap items-center gap-3">
                <button
                  id="about-download-resume-btn"
                  onClick={onOpenResume}
                  className="px-6 py-3 bg-white text-black font-bold uppercase text-xs hover:bg-[#F27D26] hover:text-white transition-colors flex items-center gap-2 cursor-pointer shadow-md"
                >
                  <Download className="w-4 h-4" />
                  Download Full Resume
                </button>
                <a
                  href="#contact"
                  className="px-5 py-3 border border-white/20 text-white font-bold uppercase text-xs hover:bg-white/10 transition-colors"
                >
                  Get In Touch
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: 4 Key Pillars Cards with Artistic Flair left borders */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {highlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div 
                  key={idx}
                  className="p-5 bg-[#141414] border-l-4 border-white/20 hover:border-[#F27D26] border-y border-r border-white/5 transition-all duration-200 group shadow-lg"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-white/5 border border-white/10 text-white flex items-center justify-center shrink-0 group-hover:bg-[#F27D26] group-hover:text-black transition-all">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-sm sm:text-base font-bold text-white uppercase font-display group-hover:text-[#F27D26] transition-colors">
                        {item.title}
                      </h4>
                      <p className="text-xs text-gray-400 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
