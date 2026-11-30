import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export type LegalModalType = 'privacy' | 'accessibility' | null;

interface LegalModalProps {
  type: LegalModalType;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ type, onClose }) => {
  useEffect(() => {
    if (!type) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [type, onClose]);

  if (!type) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#202124]/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white border border-[#202124]/20 p-6 sm:p-8 max-h-[85vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#202124]/10 pb-4">
          <h2 id="legal-modal-title" className="font-display text-xl font-bold text-[#202124]">
            {type === 'privacy' ? 'Privacy Policy Notice' : 'Accessibility Statement'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 text-[#34383D] hover:text-[#202124] hover:bg-[#F4F5F6] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {type === 'privacy' ? (
          <div className="mt-5 space-y-4 text-sm text-[#34383D] leading-relaxed">
            <p>
              <strong>VAN Fire Design Group</strong> respects the confidentiality of your project
              information, architectural drawings, specifications, and personal contact details.
            </p>
            <p>
              Information submitted through our Project Inquiry or Careers forms is collected solely
              to evaluate project scope, prepare design proposals, or review employment
              applications. We do not sell, rent, or distribute inquiry data or uploaded documents to
              third parties for marketing purposes.
            </p>
            <p>
              <em>Policy Integration Note:</em> Before deploying to production, replace this
              placeholder summary with your organization’s finalized privacy policy reflecting your
              designated data retention schedule, jurisdiction (US/Canada privacy compliance such as
              PIPEDA), and official privacy contact address.
            </p>
          </div>
        ) : (
          <div className="mt-5 space-y-4 text-sm text-[#34383D] leading-relaxed">
            <p>
              <strong>VAN Fire Design Group</strong> is committed to ensuring digital accessibility
              for people with disabilities across the United States and Canada.
            </p>
            <p>
              This website is built with semantic HTML landmarks, keyboard-navigable controls,
              visible focus indicators, high-contrast typography, descriptive alternative text, and
              support for reduced-motion user preferences aligned with WCAG 2.1 AA guidelines.
            </p>
            <p>
              If you experience any difficulty accessing information or submitting a project inquiry
              or career application, please contact us through our Contact page so we can provide
              assistance or alternative document formats.
            </p>
          </div>
        )}

        <div className="mt-6 pt-4 border-t border-[#202124]/10 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 bg-[#202124] text-white text-xs font-semibold tracking-wide hover:bg-[#34383D] transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
