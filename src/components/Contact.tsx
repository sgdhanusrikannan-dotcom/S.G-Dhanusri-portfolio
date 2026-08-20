import { useState, FormEvent } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ContactFormData } from '../types';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  Instagram, 
  Github, 
  Send, 
  Check, 
  Copy, 
  Sparkles, 
  MessageSquare,
  Clock,
  ArrowUpRight
} from 'lucide-react';

interface ContactProps {
  onShowToast: (msg: string) => void;
}

export default function Contact({ onShowToast }: ContactProps) {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    subject: 'Project Inquiry / Video Editing',
    message: ''
  });

  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(label);
    onShowToast(`Copied ${label} to clipboard!`);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      onShowToast('Please fill in all required fields.');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate instantaneous graceful dispatch
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      onShowToast('Thank you! Your message has been sent successfully.');
      setFormData({
        name: '',
        email: '',
        subject: 'Project Inquiry / Video Editing',
        message: ''
      });
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0A0A0A] border-t border-[#1A1A1A] relative">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-white/10 pb-6 gap-4">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#666] block mb-1">
              05. Get In Touch
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight font-display">
              Start a Collaboration
            </h2>
          </div>
          <p className="text-gray-400 font-mono text-xs max-w-md uppercase tracking-wider">
            Commercial Video Production • Generative AI Campaigns • Visual Branding
          </p>
        </div>

        {/* Contact Container Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Info & Social Channels */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Contact Card */}
            <div className="p-6 sm:p-7 bg-[#141414] border border-white/10 space-y-6 shadow-xl">
              <div className="space-y-2">
                <h3 className="text-lg font-bold uppercase text-white font-display">
                  Direct Channels
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Feel free to send an email, reach out via LinkedIn, or connect directly on phone / WhatsApp.
                </p>
              </div>

              {/* Contact List */}
              <div className="space-y-3">
                {/* Email Item */}
                <div className="p-3.5 bg-[#0A0A0A] border border-white/10 flex items-center justify-between gap-3 group">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div className="w-9 h-9 bg-[#F27D26] text-black flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="overflow-hidden">
                      <p className="text-[10px] font-mono font-bold uppercase text-gray-400">Direct Email</p>
                      <a 
                        href={`mailto:${PERSONAL_INFO.email}`} 
                        className="text-xs font-mono font-bold text-white hover:text-[#F27D26] transition-colors truncate block"
                      >
                        {PERSONAL_INFO.email}
                      </a>
                    </div>
                  </div>
                  <button
                    id="copy-email-btn"
                    onClick={() => handleCopy(PERSONAL_INFO.email, 'Email')}
                    className="p-2 bg-white/5 hover:bg-white/15 border border-white/10 text-gray-300 hover:text-white transition-all shrink-0 cursor-pointer"
                    title="Copy Email Address"
                  >
                    {copiedField === 'Email' ? <Check className="w-4 h-4 text-[#F27D26]" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Phone Item */}
                <div className="p-3.5 bg-[#0A0A0A] border border-white/10 flex items-center justify-between gap-3 group">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div className="w-9 h-9 bg-white text-black flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div className="overflow-hidden">
                      <p className="text-[10px] font-mono font-bold uppercase text-gray-400">Phone & WhatsApp</p>
                      <a 
                        href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`} 
                        className="text-xs font-mono font-bold text-white hover:text-[#F27D26] transition-colors block"
                      >
                        {PERSONAL_INFO.phone}
                      </a>
                    </div>
                  </div>
                  <button
                    id="copy-phone-btn"
                    onClick={() => handleCopy(PERSONAL_INFO.phone, 'Phone number')}
                    className="p-2 bg-white/5 hover:bg-white/15 border border-white/10 text-gray-300 hover:text-white transition-all shrink-0 cursor-pointer"
                    title="Copy Phone Number"
                  >
                    {copiedField === 'Phone number' ? <Check className="w-4 h-4 text-[#F27D26]" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Location */}
                <div className="p-3.5 bg-[#0A0A0A] border border-white/10 flex items-center gap-3">
                  <div className="w-9 h-9 bg-white/10 text-[#F27D26] border border-white/20 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono font-bold uppercase text-gray-400">Location Base</p>
                    <p className="text-xs font-mono font-bold text-white uppercase">
                      {PERSONAL_INFO.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="space-y-3 pt-2">
                <p className="text-[10px] font-mono uppercase tracking-widest text-gray-400 font-bold">
                  Social Networks
                </p>
                <div className="grid grid-cols-3 gap-2">
                  <a
                    id="social-linkedin-card"
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 bg-[#0A0A0A] hover:bg-white/5 border border-white/10 hover:border-[#F27D26] flex flex-col items-center justify-center gap-1.5 transition-all text-gray-300 hover:text-white group"
                  >
                    <Linkedin className="w-4 h-4 text-white group-hover:text-[#F27D26] transition-colors" />
                    <span className="text-[10px] font-mono uppercase font-bold">LinkedIn</span>
                  </a>

                  <a
                    id="social-instagram-card"
                    href={PERSONAL_INFO.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 bg-[#0A0A0A] hover:bg-white/5 border border-white/10 hover:border-[#F27D26] flex flex-col items-center justify-center gap-1.5 transition-all text-gray-300 hover:text-white group"
                  >
                    <Instagram className="w-4 h-4 text-white group-hover:text-[#F27D26] transition-colors" />
                    <span className="text-[10px] font-mono uppercase font-bold">Instagram</span>
                  </a>

                  <a
                    id="social-github-card"
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 bg-[#0A0A0A] hover:bg-white/5 border border-white/10 hover:border-[#F27D26] flex flex-col items-center justify-center gap-1.5 transition-all text-gray-300 hover:text-white group"
                  >
                    <Github className="w-4 h-4 text-white group-hover:text-[#F27D26] transition-colors" />
                    <span className="text-[10px] font-mono uppercase font-bold">GitHub</span>
                  </a>
                </div>
              </div>

              {/* Response Time Badge */}
              <div className="flex items-center gap-2 text-xs font-mono text-gray-400 pt-1">
                <Clock className="w-3.5 h-3.5 text-[#F27D26] shrink-0" />
                <span>Response window: <strong className="text-white">12–24 hours</strong></span>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 bg-[#141414] border border-white/10 shadow-xl space-y-6">
              
              <div className="space-y-1">
                <h3 className="text-lg font-bold uppercase text-white font-display">
                  Send a Direct Inquiry
                </h3>
                <p className="text-xs text-gray-400">
                  Fill in the project details below and I will get back to you with timelines and availability.
                </p>
              </div>

              {isSubmitted ? (
                <div className="p-6 bg-[#0A0A0A] border-2 border-[#F27D26] text-center space-y-3 animate-in fade-in duration-300">
                  <div className="w-10 h-10 bg-[#F27D26] text-black flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="text-base font-bold uppercase text-white font-display">Message Sent Successfully</h4>
                  <p className="text-xs text-gray-300 max-w-md mx-auto font-mono">
                    Thank you for reaching out. S.G. Dhanusri has received your message and will respond shortly.
                  </p>
                </div>
              ) : (
                <form id="portfolio-contact-form" onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono uppercase font-bold text-gray-300">
                        Your Name <span className="text-[#F27D26]">*</span>
                      </label>
                      <input
                        id="contact-input-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Alex Rivera"
                        className="w-full px-3.5 py-2.5 bg-[#0A0A0A] border border-white/20 text-white placeholder-gray-600 text-xs font-mono focus:outline-none focus:border-[#F27D26] transition-colors"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono uppercase font-bold text-gray-300">
                        Email Address <span className="text-[#F27D26]">*</span>
                      </label>
                      <input
                        id="contact-input-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. alex@studio.com"
                        className="w-full px-3.5 py-2.5 bg-[#0A0A0A] border border-white/20 text-white placeholder-gray-600 text-xs font-mono focus:outline-none focus:border-[#F27D26] transition-colors"
                      />
                    </div>
                  </div>

                  {/* Subject / Service Selection */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono uppercase font-bold text-gray-300">
                      Service / Project Type
                    </label>
                    <select
                      id="contact-select-service"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-[#0A0A0A] border border-white/20 text-white text-xs font-mono focus:outline-none focus:border-[#F27D26] transition-colors"
                    >
                      <option value="AI Product Advertisement Videos">AI Product Advertisement Videos</option>
                      <option value="YouTube Video Editing & Channel Packaging">YouTube Video Editing & Channel Packaging</option>
                      <option value="Instagram Reels & Viral Short Form">Instagram Reels & Viral Short Form</option>
                      <option value="Poster Design & Brand Identity">Poster Design & Brand Identity</option>
                      <option value="AI Story Animation & Explainer">AI Story Animation & Explainer</option>
                      <option value="Other Project / General Inquiry">Other Project / General Inquiry</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono uppercase font-bold text-gray-300">
                      Your Message <span className="text-[#F27D26]">*</span>
                    </label>
                    <textarea
                      id="contact-input-message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Describe your vision, timeline, or requirements..."
                      className="w-full px-3.5 py-2.5 bg-[#0A0A0A] border border-white/20 text-white placeholder-gray-600 text-xs font-mono focus:outline-none focus:border-[#F27D26] transition-colors resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    id="contact-submit-btn"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 px-6 bg-white text-black font-bold uppercase text-xs hover:bg-[#F27D26] hover:text-white transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 shadow-lg"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-black border-t-transparent animate-spin" />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
