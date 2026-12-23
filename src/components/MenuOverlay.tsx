import React, { useEffect } from 'react';
import { ArrowUpRight, FileText, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface MenuOverlayProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: 'projects-index', label: 'Selected Projects', index: '01' },
  { id: 'punarnava-t2a', label: 'Punarnava & T2A', index: '02' },
  { id: 'credentials', label: 'Skills & Recognition', index: '03' },
  { id: 'contact', label: 'Contact', index: '04' },
];

export const MenuOverlay: React.FC<MenuOverlayProps> = ({ open, onClose, onNavigate }) => {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-[#111111] text-white"
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation menu"
    >
      <div className="flex items-center justify-between px-6 py-6 sm:px-10 border-b border-white/10">
        <span className="font-sans-archivo font-semibold text-2xl tracking-[-0.06em]">
          {PROFILE.monogram}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white hover:bg-white hover:text-[#111111] transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between px-6 py-10 sm:px-10 max-w-6xl w-full mx-auto">
        <nav className="flex flex-col divide-y divide-white/10 border-b border-white/10">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onClose();
                onNavigate(item.id);
              }}
              className="group flex items-baseline justify-between py-6 sm:py-8 text-left cursor-pointer"
            >
              <div className="flex items-baseline gap-5">
                <span className="font-mono-readout text-xs text-[#2f63ff]">
                  {item.index}
                </span>
                <span className="font-display uppercase text-4xl sm:text-6xl text-white group-hover:text-[#2f63ff] transition-colors">
                  {item.label}
                </span>
              </div>
              <span className="text-sm text-white/40 group-hover:text-white transition-colors">
                →
              </span>
            </button>
          ))}
        </nav>

        <div className="flex flex-wrap items-center justify-between gap-6 pt-8 text-xs font-sans-archivo uppercase tracking-[0.1em] text-white/60">
          <div className="flex flex-wrap items-center gap-6">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-white transition-colors"
            >
              GitHub <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-white transition-colors"
            >
              LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={PROFILE.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#2f63ff] hover:text-white transition-colors"
            >
              <FileText className="h-3.5 w-3.5" /> Resume PDF
            </a>
          </div>
          <span>{PROFILE.location}</span>
        </div>
      </div>
    </div>
  );
};
