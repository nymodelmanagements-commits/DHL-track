import { Globe2, Headphones, X } from 'lucide-react';
import { useEffect } from 'react';
import type { InfoModalTopic } from './Header';

interface InfoModalProps {
  topic: InfoModalTopic;
  onClose: () => void;
}

export function InfoModal({ topic, onClose }: InfoModalProps) {
  useEffect(() => {
    if (!topic) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [topic, onClose]);

  if (!topic) return null;

  const isStandards = topic === 'standards';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-xl border border-slate-200 w-full max-w-lg shadow-xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            {isStandards ? (
              <Globe2 className="w-5 h-5 text-[#F59E0B]" aria-hidden="true" />
            ) : (
              <Headphones className="w-5 h-5 text-[#F59E0B]" aria-hidden="true" />
            )}
            <h2
              id="info-modal-title"
              className="font-display text-lg font-bold text-[#0F172A]"
            >
              {isStandards
                ? 'International Transit Standards'
                : 'Customs & Support Desk'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 space-y-4 text-sm text-slate-600 leading-relaxed">
          {isStandards ? (
            <>
              <p>
                <strong className="text-[#0F172A]">
                  International Priority Express
                </strong>{' '}
                shipments route through our primary European air freight hub in Leipzig before crossing the Atlantic to North American gateways.
              </p>
              <dl className="divide-y divide-slate-100 border-t border-b border-slate-100">
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-slate-500">Europe to Canada Transit</dt>
                  <dd className="font-semibold text-[#0F172A] tabular-nums">
                    4–6 Business Days
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-slate-500">European Air Freight Hub</dt>
                  <dd className="font-semibold text-[#0F172A]">
                    Leipzig (LEJ) / Frankfurt (FRA)
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-slate-500">Ontario Clearance Gateway</dt>
                  <dd className="font-semibold text-[#0F172A]">
                    Toronto Pearson (YYZ)
                  </dd>
                </div>
              </dl>
            </>
          ) : (
            <>
              <p>
                Shipments originating outside the European Union (such as Switzerland) undergo export transit verification at our Leipzig International Air Hub prior to transatlantic loading.
              </p>
              <dl className="divide-y divide-slate-100 border-t border-b border-slate-100">
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-slate-500">Leipzig Customs Brokerage</dt>
                  <dd className="font-mono font-medium text-[#0F172A] tabular-nums">
                    +49 341 224 8810
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-slate-500">European Dispatch Desk</dt>
                  <dd className="font-mono font-medium text-[#0F172A] tabular-nums">
                    +41 44 580 24 90
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-slate-500">North America Care</dt>
                  <dd className="font-mono font-medium text-[#0F172A] tabular-nums">
                    +1 (800) 555-0194
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-slate-500">Customs Documentation</dt>
                  <dd className="font-medium text-[#0F172A]">
                    customs@aeroveloce-express.com
                  </dd>
                </div>
              </dl>
            </>
          )}

          <div className="pt-2 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-[#0F172A] hover:bg-slate-800 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
