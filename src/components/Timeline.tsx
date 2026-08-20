import { useState } from 'react';
import { EDUCATION_DATA, CERTIFICATIONS_DATA, EXPERIENCE_DATA } from '../data/portfolioData';
import { 
  GraduationCap, 
  Award, 
  Briefcase, 
  Calendar, 
  MapPin, 
  CheckCircle2, 
  Sparkles,
  ChevronRight
} from 'lucide-react';

export default function Timeline() {
  const [activeTab, setActiveTab] = useState<'all' | 'education' | 'certifications' | 'experience'>('all');

  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0A0A0A] border-t border-[#1A1A1A] relative">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-white/10 pb-6 gap-4">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#666] block mb-1">
              04. Journey & Credentials
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight font-display">
              Education & Certifications
            </h2>
          </div>
          <p className="text-gray-400 font-mono text-xs max-w-md uppercase tracking-wider">
            Academic training in Visual Communication • Verified Industry Certifications
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex flex-wrap items-center justify-start gap-2">
          {[
            { id: 'all', label: 'All Milestones' },
            { id: 'education', label: 'Education' },
            { id: 'certifications', label: 'Certifications' },
            { id: 'experience', label: 'Experience' },
          ].map((tab) => (
            <button
              key={tab.id}
              id={`timeline-tab-${tab.id}`}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#F27D26] text-black font-black shadow-md'
                  : 'bg-[#141414] text-gray-300 hover:text-white border border-white/10 hover:border-white/30'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Education Column */}
          {(activeTab === 'all' || activeTab === 'education') && (
            <div className={`${activeTab === 'education' ? 'lg:col-span-12' : 'lg:col-span-6'} space-y-6`}>
              <div className="flex items-center gap-2.5 pb-2 border-b border-white/10">
                <div className="w-8 h-8 bg-[#F27D26] text-black flex items-center justify-center">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <h3 className="text-lg font-bold text-white uppercase font-display">Academic Education</h3>
              </div>

              <div className="relative pl-6 border-l-2 border-white/20 space-y-6">
                {EDUCATION_DATA.map((edu) => (
                  <div key={edu.id} className="relative group">
                    {/* Square Bullet */}
                    <div className="absolute -left-[31px] top-2 w-3.5 h-3.5 bg-[#F27D26] border border-black group-hover:scale-125 transition-transform" />
                    
                    <div className="p-5 bg-[#141414] border border-white/10 group-hover:border-[#F27D26] transition-colors space-y-3 shadow-xl">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 bg-white/5 text-[#F27D26] border border-white/10 flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {edu.duration}
                        </span>
                        {edu.grade && (
                          <span className="text-[10px] font-mono font-bold text-white bg-white/10 border border-white/20 px-2 py-0.5 uppercase">
                            Score: {edu.grade}
                          </span>
                        )}
                      </div>

                      <div>
                        <h4 className="text-base sm:text-lg font-bold text-white uppercase font-display group-hover:text-[#F27D26] transition-colors">
                          {edu.degree}
                        </h4>
                        <p className="text-xs text-gray-400 font-mono uppercase pt-1 flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#F27D26] shrink-0" />
                          {edu.institution}, {edu.location}
                        </p>
                      </div>

                      <div className="space-y-1.5 pt-2 border-t border-white/5">
                        {edu.highlights.map((h, i) => (
                          <div key={i} className="flex items-start gap-2 text-xs text-gray-300">
                            <ChevronRight className="w-3.5 h-3.5 text-[#F27D26] shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Certifications & Experience Column */}
          {(activeTab === 'all' || activeTab === 'certifications' || activeTab === 'experience') && (
            <div className={`${activeTab !== 'all' ? 'lg:col-span-12' : 'lg:col-span-6'} space-y-8`}>
              
              {/* Certifications */}
              {(activeTab === 'all' || activeTab === 'certifications') && (
                <div className="space-y-6">
                  <div className="flex items-center gap-2.5 pb-2 border-b border-white/10">
                    <div className="w-8 h-8 bg-white/10 text-[#F27D26] border border-white/20 flex items-center justify-center">
                      <Award className="w-4 h-4" />
                    </div>
                    <h3 className="text-lg font-bold text-white uppercase font-display">Certifications</h3>
                  </div>

                  <div className="relative pl-6 border-l-2 border-white/20 space-y-6">
                    {CERTIFICATIONS_DATA.map((cert) => (
                      <div key={cert.id} className="relative group">
                        <div className="absolute -left-[31px] top-2 w-3.5 h-3.5 bg-[#F27D26] border border-black group-hover:scale-125 transition-transform" />
                        
                        <div className="p-5 bg-[#141414] border border-white/10 group-hover:border-[#F27D26] transition-colors space-y-2.5 shadow-xl">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-mono font-bold uppercase text-[#F27D26] bg-white/5 px-2 py-0.5 border border-white/10">
                              {cert.year}
                            </span>
                          </div>
                          
                          <div>
                            <h4 className="text-base font-bold text-white uppercase font-display group-hover:text-[#F27D26] transition-colors">
                              {cert.title}
                            </h4>
                            <p className="text-xs font-mono text-gray-400 uppercase pt-0.5">
                              {cert.issuer}
                            </p>
                          </div>

                          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/5">
                            {cert.skillsGained.map((skill, idx) => (
                              <span key={idx} className="text-[10px] font-mono uppercase px-2 py-0.5 bg-white/5 text-gray-300 border border-white/10">
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Freelance Experience */}
              {(activeTab === 'all' || activeTab === 'experience') && (
                <div className="space-y-6 pt-2">
                  <div className="flex items-center gap-2.5 pb-2 border-b border-white/10">
                    <div className="w-8 h-8 bg-[#F27D26] text-black flex items-center justify-center">
                      <Briefcase className="w-4 h-4" />
                    </div>
                    <h3 className="text-lg font-bold text-white uppercase font-display">Practical Experience</h3>
                  </div>

                  <div className="relative pl-6 border-l-2 border-white/20 space-y-6">
                    {EXPERIENCE_DATA.map((exp) => (
                      <div key={exp.id} className="relative group">
                        <div className="absolute -left-[31px] top-2 w-3.5 h-3.5 bg-[#F27D26] border border-black group-hover:scale-125 transition-transform" />
                        
                        <div className="p-5 bg-[#141414] border border-white/10 group-hover:border-[#F27D26] transition-colors space-y-3 shadow-xl">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-mono font-bold uppercase text-[#F27D26] bg-white/5 px-2 py-0.5 border border-white/10">
                              {exp.period}
                            </span>
                            <span className="text-[10px] font-mono text-gray-400 uppercase">{exp.type}</span>
                          </div>

                          <div>
                            <h4 className="text-base font-bold text-white uppercase font-display group-hover:text-[#F27D26] transition-colors">
                              {exp.role}
                            </h4>
                            <p className="text-xs font-mono text-gray-400 uppercase pt-0.5">
                              {exp.company}
                            </p>
                          </div>

                          <p className="text-xs text-gray-300 font-normal">
                            {exp.description}
                          </p>

                          <div className="space-y-1.5 pt-2 border-t border-white/5">
                            {exp.achievements.map((ach, idx) => (
                              <div key={idx} className="flex items-start gap-2 text-xs text-gray-300">
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#F27D26] shrink-0 mt-0.5" />
                                <span>{ach}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          )}

        </div>

      </div>
    </section>
  );
}
