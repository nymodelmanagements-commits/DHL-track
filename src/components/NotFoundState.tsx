import { AlertCircle, ArrowLeft } from 'lucide-react';
import { DEFAULT_TRACKING_NUMBER } from '../data/shipments';

interface NotFoundStateProps {
  searchedQuery: string;
  onResetToDefault: () => void;
}

export function NotFoundState({
  searchedQuery,
  onResetToDefault,
}: NotFoundStateProps) {
  return (
    <section
      role="status"
      aria-live="polite"
      className="bg-white rounded-xl border border-slate-200 p-8 sm:p-10 text-center max-w-2xl mx-auto"
    >
      <div className="w-12 h-12 rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center mx-auto">
        <AlertCircle className="w-6 h-6 text-[#D97706]" aria-hidden="true" />
      </div>

      <h2 className="mt-4 font-display text-xl font-bold text-[#0F172A]">
        Shipment not found — please verify your AeroVeloce tracking ID
      </h2>

      <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
        No active record matches{' '}
        <span className="font-mono font-semibold text-[#0F172A]">
          {searchedQuery}
        </span>
        . Check for typos or confirm the waybill ID with the sender.
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={onResetToDefault}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0F172A] hover:bg-slate-800 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>View Active Shipment ({DEFAULT_TRACKING_NUMBER})</span>
        </button>
      </div>
    </section>
  );
}
