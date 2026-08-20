import { useState } from 'react';
import { PROJECTS_DATA } from '../data/portfolioData';
import { ProjectItem } from '../types';
import ProjectModal from './ProjectModal';
import { 
  Briefcase, 
  ExternalLink, 
  Play, 
  Eye, 
  Sparkles, 
  Layers, 
  Share2, 
  CheckCircle,
  Github
} from 'lucide-react';

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProjectModal, setActiveProjectModal] = useState<ProjectItem | null>(null);

  const categories = ['All', 'AI Video', 'Video Editing', 'Graphic Design', 'Branding', 'Social Media'];

  const filteredProjects = selectedCategory === 'All'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0A0A0A] border-t border-[#1A1A1A] relative">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-white/10 pb-6 gap-4">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#666] block mb-1">
              03. Selected Works
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight font-display">
              Commercial & AI Projects
            </h2>
          </div>
          <p className="text-gray-400 font-mono text-xs max-w-md uppercase tracking-wider">
            Explore commercial AI video edits, YouTube packaging, brand creatives, and social media campaigns.
          </p>
        </div>

        {/* Filter Categories */}
        <div className="flex flex-wrap items-center justify-start gap-2">
          {categories.map((category) => (
            <button
              key={category}
              id={`projects-filter-${category.toLowerCase().replace(/\s+/g, '-')}`}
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

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              id={`project-card-${project.id}`}
              className="group bg-[#141414] border border-white/10 hover:border-[#F27D26] transition-all duration-200 shadow-xl flex flex-col justify-between overflow-hidden"
            >
              {/* Image Preview Container */}
              <div className="relative aspect-video w-full bg-[#0A0A0A] overflow-hidden cursor-pointer border-b border-white/10" onClick={() => setActiveProjectModal(project)}>
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/30 group-hover:from-black/95 transition-all flex flex-col justify-between p-4">
                  {/* Category Pill */}
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-wider bg-black/90 text-[#F27D26] border border-white/10">
                      {project.category}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveProjectModal(project);
                      }}
                      className="w-8 h-8 bg-[#F27D26] text-black flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                      title="Quick Preview"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>

                  {project.clientType && (
                    <div className="text-[10px] font-mono text-gray-300 uppercase tracking-wider">
                      {project.clientType}
                    </div>
                  )}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 sm:p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 
                    onClick={() => setActiveProjectModal(project)}
                    className="text-lg font-bold text-white uppercase font-display group-hover:text-[#F27D26] transition-colors cursor-pointer"
                  >
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-400 leading-relaxed line-clamp-3">
                    {project.shortDesc}
                  </p>
                </div>

                {/* Tools Badges */}
                <div className="space-y-4 pt-2">
                  <div className="flex flex-wrap gap-1.5">
                    {project.toolsUsed.map((tool, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-mono uppercase px-2 py-0.5 bg-white/5 border border-white/10 text-gray-300"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  {/* Buttons: Live Demo / Details & GitHub/LinkedIn */}
                  <div className="flex items-center gap-2 pt-3 border-t border-white/10">
                    <button
                      id={`project-demo-btn-${project.id}`}
                      onClick={() => setActiveProjectModal(project)}
                      className="flex-1 py-2 px-3 text-xs font-bold uppercase tracking-wider text-black bg-white hover:bg-[#F27D26] hover:text-white transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
                    >
                      <Play className="w-3 h-3 fill-current" />
                      Live Demo
                    </button>
                    
                    <a
                      id={`project-link-btn-${project.id}`}
                      href={project.githubOrAssetUrl || "https://www.linkedin.com/in/s-g-dhanusri-b836b8356"}
                      target="_blank"
                      rel="noreferrer"
                      className="py-2 px-3 text-xs font-bold uppercase tracking-wider text-gray-300 hover:text-white border border-white/20 hover:bg-white/10 transition-colors flex items-center justify-center gap-1.5"
                      title="View Project Links"
                    >
                      <Github className="w-3.5 h-3.5 text-gray-400" />
                      GitHub
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Modal Popup */}
      <ProjectModal 
        project={activeProjectModal} 
        onClose={() => setActiveProjectModal(null)} 
      />
    </section>
  );
}
