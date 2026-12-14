import { useEffect } from 'react';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-md sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="flex h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#111111] shadow-[0_25px_80px_rgba(0,0,0,0.85)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#0c0c0c] px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E11D48]/30 bg-[#E11D48]/10 text-[#E11D48]">
              <FileText className="h-4 w-4" />
            </div>
            <div>
              <h2 id="resume-modal-title" className="font-display text-sm font-semibold text-white sm:text-base">
                {PERSONAL_INFO.fullName} — Resume
              </h2>
              <p className="font-mono text-[11px] text-[#A1A1AA]">
                Tanishq_Abhilash_Shastri_Resume.pdf
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={PERSONAL_INFO.resumePath}
              download="Tanishq_Abhilash_Shastri_Resume.pdf"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#E11D48] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#BE123C] sm:text-sm"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download Resume</span>
            </a>

            <a
              href={PERSONAL_INFO.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#171717] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:border-white/30 hover:bg-[#222222] sm:text-sm"
            >
              <ExternalLink className="h-3.5 w-3.5 text-[#A1A1AA]" />
              <span>Open in New Tab</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume viewer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-[#A1A1AA] transition-colors hover:border-white/25 hover:text-white sm:text-sm cursor-pointer"
            >
              <X className="h-4 w-4" />
              <span className="hidden sm:inline">Close</span>
            </button>
          </div>
        </div>

        {/* Embedded Responsive PDF Viewer */}
        <div className="relative flex-1 bg-[#171717]">
          <object
            data={`${PERSONAL_INFO.resumePath}#view=FitH`}
            type="application/pdf"
            className="h-full w-full"
            aria-label="Resume PDF Preview"
          >
            <iframe
              src={`${PERSONAL_INFO.resumePath}#view=FitH`}
              title="Tanishq Abhilash Shastri Resume PDF"
              className="h-full w-full border-0"
            />
          </object>

          {/* Mobile & fallback helper bar at bottom for devices without inline PDF plugin */}
          <div className="flex items-center justify-between border-t border-white/[0.08] bg-[#0c0c0c]/95 px-4 py-2.5 text-xs text-[#A1A1AA] sm:hidden">
            <span>Having trouble viewing inline on mobile?</span>
            <a
              href={PERSONAL_INFO.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#E11D48] underline underline-offset-2"
            >
              Open PDF
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
