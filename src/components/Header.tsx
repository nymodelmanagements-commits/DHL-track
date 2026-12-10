import { Plus } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

export type InfoModalTopic = 'standards' | 'support' | null;

interface HeaderProps {
  onFocusTrack: () => void;
  onOpenInfo: (topic: 'standards' | 'support') => void;
  onOpenAddShipment: () => void;
}

export function Header({
  onFocusTrack,
  onOpenInfo,
  onOpenAddShipment,
}: HeaderProps) {
  return (
    <header className="bg-[#0F172A] text-white border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 sm:gap-8">
        <a
          href="#tracking-search"
          onClick={(e) => {
            e.preventDefault();
            onFocusTrack();
          }}
          className="flex items-center gap-2.5 sm:gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] rounded-lg py-1"
        >
          <BrandLogo />
          <span className="font-display text-base sm:text-lg font-bold tracking-tight text-white">
            AeroVeloce Express
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300"
        >
          <button
            type="button"
            onClick={onFocusTrack}
            className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] rounded px-1 py-1"
          >
            Track Shipment
          </button>
          <button
            type="button"
            onClick={() => onOpenInfo('standards')}
            className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] rounded px-1 py-1"
          >
            Transit Standards
          </button>
          <button
            type="button"
            onClick={() => onOpenInfo('support')}
            className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] rounded px-1 py-1"
          >
            Customs &amp; Support
          </button>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenAddShipment}
            className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-lg bg-[#F59E0B] hover:bg-[#D97706] text-[#0F172A] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Add Shipment</span>
          </button>
        </div>
      </div>
    </header>
  );
}
