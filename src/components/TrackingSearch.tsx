import { Search, X } from 'lucide-react';
import type { FormEvent, RefObject } from 'react';
import type { Shipment } from '../types/shipment';

interface TrackingSearchProps {
  query: string;
  onQueryChange: (value: string) => void;
  onSubmitSearch: (trackingNumber: string) => void;
  quickShipments: Shipment[];
  activeTrackingNumber: string | null;
  validationError: string | null;
  inputRef: RefObject<HTMLInputElement | null>;
}

export function TrackingSearch({
  query,
  onQueryChange,
  onSubmitSearch,
  quickShipments,
  activeTrackingNumber,
  validationError,
  inputRef,
}: TrackingSearchProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmitSearch(query);
  };

  return (
    <section
      id="tracking-search"
      aria-labelledby="tracking-hero-heading"
      className="bg-[#0F172A] text-white pt-8 pb-14 sm:pt-10 sm:pb-16 border-b border-slate-800"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h1
            id="tracking-hero-heading"
            className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]"
          >
            Track International Express Shipments
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-2xl">
            Enter your AeroVeloce Express waybill number for real-time facility milestones, customs readiness, and scheduled delivery estimates.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 max-w-3xl" noValidate>
          <label htmlFor="tracking-number-input" className="sr-only">
            AeroVeloce Tracking Number
          </label>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search
                className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                id="tracking-number-input"
                name="trackingNumber"
                type="text"
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
                placeholder="Enter tracking number (e.g., AV-849203715-CH)"
                autoComplete="off"
                spellCheck={false}
                className="w-full h-12 pl-11 pr-10 rounded-lg bg-white text-[#0F172A] placeholder:text-slate-400 font-mono text-sm sm:text-base border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#F59E0B] focus:border-[#F59E0B]"
              />
              {query.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    onQueryChange('');
                    inputRef.current?.focus();
                  }}
                  aria-label="Clear tracking number"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-700 rounded-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
            <button
              type="submit"
              className="h-12 px-6 rounded-lg bg-[#F59E0B] hover:bg-[#D97706] text-[#0F172A] font-semibold text-sm sm:text-base transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Track Shipment
            </button>
          </div>

          {validationError && (
            <p role="alert" className="mt-2.5 text-sm text-amber-300 font-medium">
              {validationError}
            </p>
          )}
        </form>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          {quickShipments.map((item) => {
            const isActive = item.trackingNumber === activeTrackingNumber;
            return (
              <button
                key={item.trackingNumber}
                type="button"
                onClick={() => {
                  onQueryChange(item.trackingNumber);
                  onSubmitSearch(item.trackingNumber);
                }}
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] ${
                  isActive
                    ? 'bg-slate-800 text-amber-300 border border-amber-400/50'
                    : 'bg-slate-800/70 text-slate-200 border border-slate-700 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <span>{isActive ? 'Active Shipment:' : 'Saved Shipment:'}</span>
                <span className="font-mono tabular-nums font-semibold">
                  {item.trackingNumber}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
