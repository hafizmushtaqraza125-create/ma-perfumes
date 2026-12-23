import React from 'react';
import { X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useStore();

  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-[calc(100vw-2.5rem)]"
      aria-live="polite"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`flex items-center justify-between gap-3 border px-4 py-3 text-xs shadow-xl backdrop-blur-md animate-slide-in-right ${
            toast.tone === 'error'
              ? 'border-red-500/40 bg-[#1a1212]/95 text-red-200'
              : toast.tone === 'neutral'
              ? 'border-[#33302a] bg-[#141414]/95 text-[#E8E4DC]'
              : 'border-[#D4AF37]/50 bg-[#141414]/95 text-[#F5F2EA]'
          }`}
        >
          <span>{toast.text}</span>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
            className="text-[#A39E93] hover:text-[#F5F2EA] cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
};
