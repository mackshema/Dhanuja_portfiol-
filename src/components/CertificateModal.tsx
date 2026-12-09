import React, { useEffect } from 'react';
import { Download, ExternalLink, X } from 'lucide-react';

export interface PreviewModalData {
  title: string;
  subtitle: string;
  url: string;
  type: 'image' | 'pdf';
}

interface CertificateModalProps {
  modalData: PreviewModalData | null;
  onClose: () => void;
}

const CertificateModal: React.FC<CertificateModalProps> = ({ modalData, onClose }) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (modalData) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [modalData, onClose]);

  if (!modalData) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="preview-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#111827]/70 p-4 backdrop-blur-xs"
    >
      <div className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-[#E5E7EB] px-6 py-4">
          <div>
            <h3 id="preview-modal-title" className="font-display text-lg font-bold text-[#111827]">
              {modalData.title}
            </h3>
            <p className="mt-0.5 text-xs font-medium text-[#059669]">{modalData.subtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={modalData.url}
              download
              className="btn-interactive inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#D1FAE5] bg-[#EEFDF4] px-3.5 py-1.5 text-xs font-semibold text-[#065F46] hover:bg-[#D1FAE5]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download</span>
            </a>
            <a
              href={modalData.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-interactive inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-[#F7F8FA] px-3.5 py-1.5 text-xs font-semibold text-[#111827] hover:border-[#111827]/40"
            >
              <span>Open in New Tab</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#111827] hover:bg-[#F7F8FA]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto bg-[#F7F8FA] p-4 sm:p-6">
          {modalData.type === 'image' ? (
            <img
              src={modalData.url}
              alt={modalData.title}
              className="mx-auto max-h-[72vh] w-auto rounded-xl border border-[#E5E7EB] bg-white object-contain"
            />
          ) : (
            <iframe
              src={modalData.url}
              title={modalData.title}
              className="h-[72vh] w-full rounded-xl border border-[#E5E7EB] bg-white"
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default CertificateModal;
