import { PERSONAL_INFO, EDUCATION_DATA, CERTIFICATIONS_DATA, PROJECTS_DATA, SKILLS_DATA } from '../data/portfolioData';
import { 
  X, 
  Printer, 
  Download, 
  Copy, 
  Mail, 
  Phone, 
  Linkedin, 
  MapPin, 
  Check, 
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { useState } from 'react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onShowToast: (msg: string) => void;
}

export default function ResumeModal({ isOpen, onClose, onShowToast }: ResumeModalProps) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadText = () => {
    const resumeText = `
==================================================
${PERSONAL_INFO.name.toUpperCase()}
${PERSONAL_INFO.role}
==================================================
Phone: ${PERSONAL_INFO.phone}
Email: ${PERSONAL_INFO.email}
LinkedIn: ${PERSONAL_INFO.linkedin}
Location: ${PERSONAL_INFO.location}

PROFESSIONAL SUMMARY
--------------------------------------------------
${PERSONAL_INFO.summary}

EDUCATION
--------------------------------------------------
* B.Sc. Visual Communication (Current - V Semester)
  PSG College of Arts and Science, Coimbatore
  2024 - 2027 (Expected Graduation: 2027)

* 12th Higher Secondary (HSC) - 70.1%
* 10th SSLC - 57.6%

TECHNICAL SKILLS
--------------------------------------------------
* Adobe Premiere Pro
* AI Video Creation
* Adobe Photoshop
* CapCut
* Canva
* Graphic Design
* Logo Design & Poster Design
* Social Media Content Creation
* Storyboarding
* Digital Marketing

KEY PROJECTS
--------------------------------------------------
* AI Product Advertisement Videos:
  Created promotional videos for herbal skincare and haircare products.
* Designed posters and branding creatives.
* YouTube Branding:
  Designed YouTube banners, logos, thumbnails, and channel branding assets.
* Social Media Content Design:
  Created Instagram posts, promotional posters, and social media creatives.
* AI Story Animation:
  Developed AI-assisted animated storytelling videos with scripting, storyboarding, and editing.

CERTIFICATIONS
--------------------------------------------------
* AI Video Creator Certification
* Digital Marketing Certification

SOFT SKILLS
--------------------------------------------------
${PERSONAL_INFO.softSkills.join(', ')}

LANGUAGES
--------------------------------------------------
* Tamil (Native)
* English (Fluent)
==================================================
`;
    const element = document.createElement('a');
    const file = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
    element.href = URL.createObjectURL(file);
    element.download = 'SG_Dhanusri_Resume.txt';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    onShowToast('Resume downloaded successfully!');
  };

  const handleCopyText = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.summary);
    setCopied(true);
    onShowToast('Summary copied to clipboard!');
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div 
      id="resume-view-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-4xl bg-[#141414] border border-white/20 shadow-2xl overflow-hidden my-6 max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Control Bar */}
        <div className="p-4 bg-[#0A0A0A] border-b border-white/10 flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-[#F27D26]"></span>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-white">
              Official Resume Preview — S.G. Dhanusri
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="resume-modal-download-btn"
              onClick={handleDownloadText}
              className="px-3 py-1.5 bg-[#F27D26] text-black text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 shadow-md cursor-pointer hover:bg-white"
              title="Download Resume file"
            >
              <Download className="w-3.5 h-3.5" />
              Download
            </button>
            <button
              id="resume-modal-print-btn"
              onClick={handlePrint}
              className="px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-mono uppercase tracking-wider transition-all flex items-center gap-1.5 border border-white/10 cursor-pointer"
              title="Print Resume"
            >
              <Printer className="w-3.5 h-3.5" />
              Print
            </button>
            <button
              id="resume-modal-close-btn"
              onClick={onClose}
              className="w-7 h-7 bg-white/5 hover:bg-[#F27D26] hover:text-black text-gray-300 transition-all flex items-center justify-center cursor-pointer ml-1"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Formatted Clean Document Area */}
        <div className="p-6 sm:p-10 overflow-y-auto bg-[#0A0A0A] text-gray-200 space-y-8 font-sans">
          
          {/* Resume Header */}
          <div className="border-b border-white/10 pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h1 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight font-display">
                {PERSONAL_INFO.name}
              </h1>
              <p className="text-sm font-mono font-bold text-[#F27D26] uppercase">
                {PERSONAL_INFO.role}
              </p>
            </div>

            {/* Contacts */}
            <div className="text-xs font-mono text-gray-300 space-y-1 sm:text-right">
              <div className="flex items-center sm:justify-end gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#F27D26]" />
                <span>{PERSONAL_INFO.phone}</span>
              </div>
              <div className="flex items-center sm:justify-end gap-1.5">
                <Mail className="w-3.5 h-3.5 text-[#F27D26]" />
                <span>{PERSONAL_INFO.email}</span>
              </div>
              <div className="flex items-center sm:justify-end gap-1.5">
                <Linkedin className="w-3.5 h-3.5 text-white" />
                <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" className="text-[#F27D26] hover:underline">
                  linkedin.com/in/s-g-dhanusri
                </a>
              </div>
            </div>
          </div>

          {/* Professional Summary */}
          <div className="space-y-2">
            <h2 className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#F27D26] border-b border-white/10 pb-1">
              Professional Summary
            </h2>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              {PERSONAL_INFO.summary}
            </p>
          </div>

          {/* Two-Column Grid: Left (Education & Skills) / Right (Projects & Certifications) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            
            {/* Left Column */}
            <div className="md:col-span-6 space-y-6">
              
              {/* Education */}
              <div className="space-y-3">
                <h2 className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#F27D26] border-b border-white/10 pb-1">
                  Education
                </h2>
                <div className="space-y-3 text-xs">
                  <div>
                    <p className="font-bold text-white uppercase">B.Sc. Visual Communication <span className="text-[#F27D26] text-xs font-mono font-normal">(Current – V Semester)</span></p>
                    <p className="text-gray-400 font-mono">PSG College of Arts and Science, Coimbatore</p>
                    <p className="text-[11px] text-gray-500 font-mono">2024 – 2027 (Expected Graduation: 2027)</p>
                  </div>
                  <div>
                    <p className="font-bold text-white uppercase">12th Higher Secondary (HSC) — <span className="text-[#F27D26] font-mono">70.1%</span></p>
                  </div>
                  <div>
                    <p className="font-bold text-white uppercase">10th SSLC — <span className="text-gray-400 font-mono">57.6%</span></p>
                  </div>
                </div>
              </div>

              {/* Technical Skills */}
              <div className="space-y-3">
                <h2 className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#F27D26] border-b border-white/10 pb-1">
                  Technical Skills
                </h2>
                <ul className="grid grid-cols-2 gap-2 text-xs text-gray-300 font-mono">
                  <li className="flex items-center gap-1.5"><span className="w-1 h-1 bg-[#F27D26]"></span>Adobe Premiere Pro</li>
                  <li className="flex items-center gap-1.5"><span className="w-1 h-1 bg-[#F27D26]"></span>AI Video Creation</li>
                  <li className="flex items-center gap-1.5"><span className="w-1 h-1 bg-[#F27D26]"></span>Adobe Photoshop</li>
                  <li className="flex items-center gap-1.5"><span className="w-1 h-1 bg-[#F27D26]"></span>CapCut</li>
                  <li className="flex items-center gap-1.5"><span className="w-1 h-1 bg-[#F27D26]"></span>Canva</li>
                  <li className="flex items-center gap-1.5"><span className="w-1 h-1 bg-[#F27D26]"></span>Graphic Design</li>
                  <li className="flex items-center gap-1.5"><span className="w-1 h-1 bg-[#F27D26]"></span>Logo & Poster Design</li>
                  <li className="flex items-center gap-1.5"><span className="w-1 h-1 bg-[#F27D26]"></span>Social Media Content</li>
                  <li className="flex items-center gap-1.5"><span className="w-1 h-1 bg-[#F27D26]"></span>Storyboarding</li>
                  <li className="flex items-center gap-1.5"><span className="w-1 h-1 bg-[#F27D26]"></span>Digital Marketing</li>
                </ul>
              </div>

              {/* Soft Skills & Languages */}
              <div className="space-y-3">
                <h2 className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#F27D26] border-b border-white/10 pb-1">
                  Soft Skills & Languages
                </h2>
                <div className="text-xs text-gray-300 space-y-1">
                  <p><strong className="text-white font-mono uppercase text-[10px]">Soft Skills:</strong> Creativity, Communication, Teamwork, Time Management, Problem Solving, Adaptability</p>
                  <p><strong className="text-white font-mono uppercase text-[10px]">Languages:</strong> Tamil (Native), English (Fluent)</p>
                </div>
              </div>

            </div>

            {/* Right Column */}
            <div className="md:col-span-6 space-y-6">
              
              {/* Projects */}
              <div className="space-y-3">
                <h2 className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#F27D26] border-b border-white/10 pb-1">
                  Key Projects
                </h2>
                <div className="space-y-3 text-xs">
                  <div>
                    <p className="font-bold text-white uppercase">AI Product Advertisement Videos</p>
                    <p className="text-gray-400 text-xs">Created promotional videos for herbal skincare and haircare products.</p>
                  </div>
                  <div>
                    <p className="font-bold text-white uppercase">Posters & Branding Creatives</p>
                    <p className="text-gray-400 text-xs">Designed visual identity assets, promotional posters, and branding creatives.</p>
                  </div>
                  <div>
                    <p className="font-bold text-white uppercase">YouTube Branding</p>
                    <p className="text-gray-400 text-xs">Designed YouTube banners, logos, thumbnails, and channel branding assets.</p>
                  </div>
                  <div>
                    <p className="font-bold text-white uppercase">Social Media Content Design</p>
                    <p className="text-gray-400 text-xs">Created Instagram posts, promotional posters, and social media creatives for digital marketing campaigns.</p>
                  </div>
                  <div>
                    <p className="font-bold text-white uppercase">AI Story Animation</p>
                    <p className="text-gray-400 text-xs">Developed AI-assisted animated storytelling videos with scripting, storyboarding, and editing.</p>
                  </div>
                </div>
              </div>

              {/* Certifications */}
              <div className="space-y-3">
                <h2 className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#F27D26] border-b border-white/10 pb-1">
                  Certifications
                </h2>
                <div className="space-y-2 text-xs text-gray-300 font-mono">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#F27D26]"></span>
                    <span className="font-bold text-white uppercase">AI Video Creator Certification</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#F27D26]"></span>
                    <span className="font-bold text-white uppercase">Digital Marketing Certification</span>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
