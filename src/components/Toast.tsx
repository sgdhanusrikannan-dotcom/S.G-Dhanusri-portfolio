import { Sparkles, X } from 'lucide-react';

interface ToastProps {
  message: string | null;
  onClose: () => void;
}

export default function Toast({ message, onClose }: ToastProps) {
  if (!message) return null;

  return (
    <div 
      id="app-toast-notification"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 bg-[#141414] border border-[#F27D26] text-white shadow-2xl animate-in slide-in-from-bottom-5 duration-300"
    >
      <div className="w-6 h-6 bg-[#F27D26] text-black flex items-center justify-center shrink-0">
        <Sparkles className="w-3.5 h-3.5" />
      </div>
      <p className="text-xs font-mono font-medium text-gray-200">{message}</p>
      <button
        onClick={onClose}
        className="p-1 text-gray-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
