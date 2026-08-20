import { ProjectItem } from '../types';
import { 
  X, 
  Play, 
  ExternalLink, 
  Sparkles, 
  CheckCircle, 
  Film, 
  Layers, 
  Award,
  ArrowRight
} from 'lucide-react';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <div 
      id="project-detail-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-3xl bg-[#141414] border border-white/20 shadow-2xl overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Close Button */}
        <button
          id="close-project-modal-btn"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-8 h-8 bg-black/80 text-white hover:bg-[#F27D26] hover:text-black border border-white/20 transition-all flex items-center justify-center cursor-pointer"
          aria-label="Close project preview"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Project Header Banner / Preview */}
        <div className="relative aspect-video w-full bg-[#0A0A0A] overflow-hidden group border-b border-white/10">
          <img 
            src={project.imageUrl} 
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent flex flex-col justify-between p-6">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-[#F27D26] text-black font-black text-[10px] font-mono uppercase tracking-wider">
                {project.category}
              </span>
              {project.clientType && (
                <span className="px-3 py-1 bg-black/80 text-gray-300 text-[10px] font-mono uppercase border border-white/10">
                  {project.clientType}
                </span>
              )}
            </div>
            
            <div>
              <h3 className="text-2xl sm:text-3xl font-black text-white uppercase font-display tracking-tight">
                {project.title}
              </h3>
            </div>
          </div>
        </div>

        {/* Modal Body Content */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[60vh] overflow-y-auto">
          
          {/* Summary */}
          <div className="space-y-2">
            <h4 className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#F27D26]">
              Project Overview
            </h4>
            <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
              {project.fullDesc}
            </p>
          </div>

          {/* Key Deliverables & Features */}
          <div className="space-y-3">
            <h4 className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#F27D26]">
              Key Deliverables & Workflows
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.features.map((feat, idx) => (
                <div key={idx} className="flex items-start gap-2.5 p-3 bg-[#0A0A0A] border border-white/10">
                  <CheckCircle className="w-4 h-4 text-[#F27D26] shrink-0 mt-0.5" />
                  <span className="text-xs text-gray-300">{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Performance Stats */}
          {project.stats && (
            <div className="grid grid-cols-3 gap-3 p-4 bg-[#0A0A0A] border border-white/10 text-center">
              {project.stats.map((stat, idx) => (
                <div key={idx}>
                  <div className="text-base sm:text-lg font-black text-white font-mono">
                    {stat.value}
                  </div>
                  <div className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Tools & Tech Stack */}
          <div className="space-y-2">
            <h4 className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-gray-400">
              Tools & Software Used
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.toolsUsed.map((tool, idx) => (
                <span 
                  key={idx}
                  className="px-2.5 py-1 bg-white/5 border border-white/10 text-[10px] font-mono uppercase font-bold text-[#F27D26]"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <a
              href="#contact"
              onClick={onClose}
              className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-black bg-white hover:bg-[#F27D26] hover:text-white transition-colors flex items-center gap-2 shadow-md"
            >
              Request Similar Project
              <ArrowRight className="w-3.5 h-3.5" />
            </a>

            <a
              href="https://www.linkedin.com/in/s-g-dhanusri-b836b8356"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 text-xs font-mono font-bold uppercase tracking-wider text-gray-300 hover:text-white bg-[#0A0A0A] hover:bg-white/10 border border-white/20 transition-colors flex items-center gap-2"
            >
              <ExternalLink className="w-3.5 h-3.5 text-[#F27D26]" />
              View on LinkedIn
            </a>
          </div>

        </div>
      </div>
    </div>
  );
}
