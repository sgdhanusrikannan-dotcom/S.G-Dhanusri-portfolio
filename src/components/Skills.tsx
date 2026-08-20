import { useState, ElementType } from 'react';
import { SKILLS_DATA } from '../data/portfolioData';
import { 
  Layers, 
  Film, 
  Image, 
  Sparkles, 
  Wand2, 
  Scissors, 
  LayoutGrid, 
  FileText, 
  TrendingUp,
  CheckCircle2
} from 'lucide-react';

const iconMap: Record<string, ElementType> = {
  Film,
  Image,
  Sparkles,
  Wand2,
  Scissors,
  LayoutGrid,
  FileText,
  TrendingUp
};

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Video Editing', 'Graphic Design', 'AI & Tools', 'Branding & Marketing'];

  const filteredSkills = selectedCategory === 'All' 
    ? SKILLS_DATA 
    : SKILLS_DATA.filter(skill => skill.category === selectedCategory);

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0A0A0A] border-t border-[#1A1A1A] relative">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-white/10 pb-6 gap-4">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#666] block mb-1">
              02. Expertise
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight font-display">
              Technical & Software Arsenal
            </h2>
          </div>
          <p className="text-gray-400 font-mono text-xs max-w-md uppercase tracking-wider">
            Industry Standards • Generative AI Tooling • Video & Graphic Engines
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-start gap-2">
          {categories.map((category) => (
            <button
              key={category}
              id={`skills-tab-${category.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                selectedCategory === category
                  ? 'bg-[#F27D26] text-black font-black shadow-md'
                  : 'bg-[#141414] text-gray-300 hover:text-white border border-white/10 hover:border-white/30'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredSkills.map((skill) => {
            const Icon = iconMap[skill.iconName] || Layers;
            return (
              <div
                key={skill.id}
                id={`skill-card-${skill.id}`}
                className="group relative p-6 bg-[#141414] border border-white/10 hover:border-[#F27D26] transition-all duration-200 shadow-xl flex flex-col justify-between"
              >
                <div className="space-y-4">
                  {/* Card Header: Icon & Category */}
                  <div className="flex items-start justify-between">
                    <div className="w-11 h-11 bg-[#0A0A0A] border border-white/10 group-hover:border-[#F27D26] text-white flex items-center justify-center transition-all group-hover:bg-[#F27D26] group-hover:text-black">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 bg-white/5 text-gray-400 border border-white/10">
                      {skill.category}
                    </span>
                  </div>

                  {/* Skill Name & Experience */}
                  <div>
                    <h3 className="text-lg font-bold text-white uppercase font-display group-hover:text-[#F27D26] transition-colors">
                      {skill.name}
                    </h3>
                    <p className="text-[11px] font-mono text-[#F27D26] font-semibold pt-0.5 uppercase tracking-wider">
                      {skill.experience}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-normal">
                    {skill.description}
                  </p>
                </div>

                {/* Bottom: Proficiency Meter & Tags */}
                <div className="space-y-3 pt-5 border-t border-white/10 mt-5">
                  {/* Proficiency Meter */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-gray-400 uppercase text-[10px] tracking-wider">Proficiency</span>
                      <span className="text-[#F27D26] font-bold">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-[#0A0A0A] overflow-hidden border border-white/10">
                      <div
                        className="h-full bg-[#F27D26] transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {skill.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-mono uppercase px-2.5 py-1 bg-white/5 border border-white/10 text-gray-300 hover:bg-[#F27D26]/20 hover:border-[#F27D26] hover:text-white transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Creative Workflow Banner with Artistic Flair */}
        <div className="p-6 sm:p-8 bg-[#141414] border-l-4 border-[#F27D26] border-y border-r border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-1.5 text-center sm:text-left">
            <h4 className="text-lg sm:text-xl font-bold uppercase text-white font-display flex items-center justify-center sm:justify-start gap-2">
              <Sparkles className="w-5 h-5 text-[#F27D26]" />
              End-to-End Creative Pipeline
            </h4>
            <p className="text-xs sm:text-sm text-gray-400 max-w-xl">
              From prompt engineering and storyboarding to color grading, sound design, and broadcast master exports.
            </p>
          </div>
          <a
            href="#contact"
            className="px-6 py-3 bg-white text-black font-bold uppercase text-xs hover:bg-[#F27D26] hover:text-white transition-colors shrink-0 shadow-md"
          >
            Start a Project
          </a>
        </div>

      </div>
    </section>
  );
}
