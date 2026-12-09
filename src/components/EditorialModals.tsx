import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { HERO_IMAGE_URL } from '../data/catalog';

interface HeroReelModalProps {
  open: boolean;
  onClose: () => void;
}

export const HeroReelModal: React.FC<HeroReelModalProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Mirexa Group — House Reel"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-md border border-white/15 bg-[#141414] text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-[#141414]/95 px-6 py-4 backdrop-blur-sm">
          <span className="aod-mono-s text-[#FFA200]">Mirexa Group — House Reel</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close house reel"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#1F1F1F] text-white hover:border-[#FFA200] hover:text-[#FFA200] transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="p-6 sm:p-8 space-y-4">
          <div className="relative aspect-video w-full overflow-hidden rounded-md border border-white/10 bg-black">
            <video
              src="/hero-preview.mp4"
              poster={HERO_IMAGE_URL}
              controls
              autoPlay
              playsInline
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 aod-mono-xs text-[#B3B3B3]">
            <span>Mirexa Group · Film, Television &amp; Literary Showreel</span>
            <span className="text-[#FFA200]">1080p Studio Master</span>
          </div>
        </div>
      </div>
    </div>
  );
};
