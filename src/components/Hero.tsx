import { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { 
  ArrowRight, 
  Mail, 
  Play, 
  Sparkles, 
  Film, 
  Layers, 
  Sliders, 
  Video, 
  Palette, 
  CheckCircle2,
  FileDown,
  TrendingUp
} from 'lucide-react';

interface HeroProps {
  onOpenResume: () => void;
}

export default function Hero({ onOpenResume }: HeroProps) {
  const [activePreviewTab, setActivePreviewTab] = useState<'video' | 'design' | 'ai'>('video');
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-grid-artistic"
    >
      {/* Background ambient lighting effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 sm:w-[500px] h-96 sm:h-[500px] bg-[#F27D26]/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        
        {/* Left Column: Hero Text and Actions */}
        <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
          
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#141414] border border-white/10 text-neutral-300 text-xs font-mono uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-[#F27D26] animate-ping"></span>
            <span className="text-neutral-400">Status:</span>
            <span className="text-[#F27D26] font-bold">Open for Freelance & Projects</span>
            <Sparkles className="w-3.5 h-3.5 text-[#F27D26] ml-0.5" />
          </div>

          {/* Heading with Artistic Flair Massive Typography */}
          <div className="space-y-3">
            <p className="text-[#F27D26] font-mono text-xs sm:text-sm uppercase tracking-[0.4em] font-semibold">
              // Creative Portfolio
            </p>
            <h1 
              id="hero-name-heading"
              className="text-5xl sm:text-7xl lg:text-[84px] font-black tracking-tighter text-white uppercase leading-[0.88] font-display"
            >
              {PERSONAL_INFO.name}
            </h1>
            <p className="text-[#F27D26] font-mono text-base sm:text-xl uppercase tracking-[0.28em] font-bold pt-1">
              {PERSONAL_INFO.role}
            </p>
          </div>

          {/* Tagline */}
          <p className="text-gray-300 text-sm sm:text-base max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
            {PERSONAL_INFO.tagline}
          </p>

          {/* CTAs with Artistic Flair styling */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
            <a
              id="hero-view-projects-btn"
              href="#projects"
              className="px-6 py-3.5 bg-white text-black font-bold uppercase text-xs hover:bg-[#F27D26] hover:text-white transition-colors flex items-center gap-2 cursor-pointer shadow-lg"
            >
              View Projects
              <ArrowRight className="w-3.5 h-3.5" />
            </a>

            <a
              id="hero-contact-me-btn"
              href="#contact"
              className="px-6 py-3.5 border border-white/20 text-white font-bold uppercase text-xs hover:bg-white/10 transition-colors flex items-center gap-2 cursor-pointer"
            >
              <Mail className="w-3.5 h-3.5 text-[#F27D26]" />
              Contact Me
            </a>

            <button
              id="hero-download-resume-btn"
              onClick={onOpenResume}
              className="px-5 py-3.5 bg-[#141414] border border-white/10 hover:border-[#F27D26] text-white font-bold uppercase text-xs hover:text-[#F27D26] transition-colors flex items-center gap-2 cursor-pointer"
            >
              <FileDown className="w-3.5 h-3.5 text-[#F27D26]" />
              Download Resume
            </button>
          </div>

          {/* Key Metrics / Highlights Grid */}
          <div className="pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-3 text-left">
            {PERSONAL_INFO.stats.map((stat, idx) => (
              <div key={idx} className="p-3 bg-[#141414] border border-white/5 hover:border-[#F27D26]/40 transition-colors">
                <div className="font-display text-xl sm:text-2xl font-black text-[#F27D26]">
                  {stat.value}
                </div>
                <div className="text-[11px] text-gray-400 font-mono uppercase tracking-wider mt-0.5">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Creative Suite Studio Showcase Mockup */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-md lg:max-w-none">
            
            {/* Outer Framing Artistic Container */}
            <div className="bg-[#141414] p-4 sm:p-5 border-4 border-[#1A1A1A] shadow-2xl relative">
              <div className="space-y-4">
                
                {/* Editor Window Header */}
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1.5">
                      <span className="w-2.5 h-2.5 bg-[#F27D26] inline-block"></span>
                      <span className="w-2.5 h-2.5 bg-white/40 inline-block"></span>
                      <span className="w-2.5 h-2.5 bg-white/20 inline-block"></span>
                    </div>
                    <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider pl-1">Dhanusri_Studio_v2.prproj</span>
                  </div>
                  
                  {/* Mode Pill Switcher */}
                  <div className="flex items-center bg-[#0A0A0A] p-0.5 border border-white/10 text-[10px] font-mono uppercase">
                    <button
                      onClick={() => setActivePreviewTab('video')}
                      className={`px-2.5 py-1 transition-all ${
                        activePreviewTab === 'video' ? 'bg-[#F27D26] text-black font-black' : 'text-gray-400 hover:text-white'
                      }`}
                    >
                      Video
                    </button>
                    <button
                      onClick={() => setActivePreviewTab('design')}
                      className={`px-2.5 py-1 transition-all ${
                        activePreviewTab === 'design' ? 'bg-[#F27D26] text-black font-black' : 'text-gray-400 hover:text-white'
                      }`}
                    >
                      Design
                    </button>
                    <button
                      onClick={() => setActivePreviewTab('ai')}
                      className={`px-2.5 py-1 transition-all ${
                        activePreviewTab === 'ai' ? 'bg-[#F27D26] text-black font-black' : 'text-gray-400 hover:text-white'
                      }`}
                    >
                      AI Art
                    </button>
                  </div>
                </div>

                {/* Viewport Canvas Simulation */}
                <div className="relative aspect-video bg-[#0A0A0A] border border-white/10 group overflow-hidden">
                  {activePreviewTab === 'video' && (
                    <div className="relative w-full h-full">
                      <img 
                        src="https://images.unsplash.com/photo-1608248597359-0a56e7279288?auto=format&fit=crop&w=800&q=80" 
                        alt="Herbal Product Commercial Edit" 
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/30 flex flex-col justify-between p-3">
                        <div className="flex items-center justify-between text-[10px]">
                          <span className="px-2 py-0.5 bg-[#F27D26] font-bold text-black uppercase font-mono tracking-wider">
                            REC 4K
                          </span>
                          <span className="font-mono text-white bg-black/80 px-2 py-0.5 border border-white/10">
                            00:01:24:18
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-xs font-bold text-white uppercase font-display">Herbal Care AI Ad Campaign</p>
                            <p className="text-[10px] text-[#F27D26] font-mono">Color Grading & Motion Synced</p>
                          </div>
                          <button 
                            onClick={() => setIsPlaying(!isPlaying)}
                            className="w-8 h-8 bg-[#F27D26] text-black flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
                          >
                            <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {activePreviewTab === 'design' && (
                    <div className="relative w-full h-full">
                      <img 
                        src="https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=800&q=80" 
                        alt="Poster Layout Design" 
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/50 p-3 flex flex-col justify-between">
                        <div className="text-right">
                          <span className="text-[10px] bg-white/10 text-white border border-white/20 px-2 py-0.5 font-mono uppercase">
                            300 DPI Vector
                          </span>
                        </div>
                        <div>
                          <span className="text-xs font-bold text-white uppercase font-display block">Visual Arts Brand Poster</span>
                          <span className="text-[10px] text-gray-400 font-mono">Photoshop Typography & Layout</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {activePreviewTab === 'ai' && (
                    <div className="relative w-full h-full">
                      <img 
                        src="https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=800&q=80" 
                        alt="AI Story Animation Frame" 
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/50 p-3 flex flex-col justify-between">
                        <div className="flex items-center gap-1 text-[10px] text-[#F27D26] font-bold bg-black/80 border border-white/10 px-2 py-0.5 w-fit uppercase font-mono">
                          <Sparkles className="w-3 h-3" /> AI Generative Scripting
                        </div>
                        <div>
                          <span className="text-xs font-bold text-white uppercase font-display block">AI Character Storyboard</span>
                          <span className="text-[10px] text-gray-400 font-mono">Frame-by-frame narrative continuity</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Multitrack Timeline Mockup */}
                <div className="space-y-1.5 pt-1">
                  <div className="flex items-center justify-between text-[10px] text-gray-400 font-mono uppercase">
                    <span className="flex items-center gap-1"><Film className="w-3 h-3 text-[#F27D26]" /> V1: 4K Master Track</span>
                    <span className="text-[#F27D26]">Synced</span>
                  </div>
                  {/* Track 1 */}
                  <div className="h-4 bg-[#0A0A0A] border border-white/10 flex gap-1 p-0.5 overflow-hidden">
                    <div className="w-1/3 bg-[#F27D26] text-[8px] font-mono font-bold text-black flex items-center px-1 truncate">
                      Hook_01.mp4
                    </div>
                    <div className="w-1/4 bg-white/20 text-[8px] font-mono font-bold text-white flex items-center px-1 truncate">
                      AI_Broll.mov
                    </div>
                    <div className="w-1/3 bg-[#F27D26]/80 text-[8px] font-mono font-bold text-black flex items-center px-1 truncate">
                      CTA_End.mp4
                    </div>
                  </div>
                  {/* Track 2: Audio */}
                  <div className="flex items-center justify-between text-[10px] text-gray-400 font-mono uppercase pt-1">
                    <span className="flex items-center gap-1"><Layers className="w-3 h-3 text-white" /> A1: Voiceover & SFX</span>
                    <span className="text-white">-6 dB Normalized</span>
                  </div>
                  <div className="h-4 bg-[#0A0A0A] border border-white/10 flex gap-1 p-0.5 overflow-hidden">
                    <div className="w-full bg-white/10 flex items-center justify-center">
                      <div className="flex items-center gap-0.5 h-2 w-full px-2">
                        {Array.from({ length: 24 }).map((_, i) => (
                          <div 
                            key={i} 
                            className="bg-[#F27D26] w-1"
                            style={{ height: `${(i % 5 + 2) * 20}%` }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Software Stack Floating Badges */}
                <div className="pt-2 flex flex-wrap items-center justify-between gap-1 text-[10px] text-neutral-300 font-mono uppercase">
                  <span className="font-bold text-gray-500">Core Tools:</span>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="px-2 py-0.5 bg-white/5 border border-white/10 text-white">
                      Premiere Pro
                    </span>
                    <span className="px-2 py-0.5 bg-white/5 border border-white/10 text-white">
                      Photoshop
                    </span>
                    <span className="px-2 py-0.5 bg-white/5 border border-white/10 text-white">
                      CapCut
                    </span>
                    <span className="px-2 py-0.5 bg-white/5 border border-white/10 text-[#F27D26]">
                      AI Gen
                    </span>
                  </div>
                </div>

              </div>
            </div>

            {/* Floating Decorative Academic Card */}
            <div className="hidden sm:flex absolute -bottom-5 -left-5 bg-[#0A0A0A] border-2 border-white/10 p-3.5 items-center gap-3 shadow-2xl animate-float-slow">
              <div className="w-9 h-9 bg-[#F27D26] text-black flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-black" />
              </div>
              <div>
                <p className="text-xs font-bold text-white uppercase font-display">PSG College of Arts & Science</p>
                <p className="text-[10px] text-gray-400 font-mono">B.Sc. Visual Communication</p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
