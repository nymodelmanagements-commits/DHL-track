import { CalendarClock, Check, Copy, PlaneTakeoff } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { Shipment } from '../types/shipment';
import { formatEstimatedDelivery } from '../utils/tracking';

interface ShipmentOverviewCardProps {
  shipment: Shipment;
  referenceDate: Date;
}

export function ShipmentOverviewCard({
  shipment,
  referenceDate,
}: ShipmentOverviewCardProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
  }, [shipment.trackingNumber]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shipment.trackingNumber);
      setCopied(true);
    } catch {
      // Fallback selection copy for restricted environments
      const textarea = document.createElement('textarea');
      textarea.value = shipment.trackingNumber;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
    }
  };

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const estimatedDelivery = formatEstimatedDelivery(
    referenceDate,
    shipment.estimatedBusinessDays,
    shipment.deliveryWindow
  );

  return (
    <section
      aria-labelledby="shipment-overview-heading"
      className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8"
    >
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
        <div className="space-y-3 min-w-0">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="text-xs font-medium text-slate-500">
              Tracking Number
            </span>
            <span className="text-slate-300" aria-hidden="true">
              ·
            </span>
            <span className="text-xs font-medium text-slate-500">
              {shipment.serviceLevel}
            </span>
            {shipment.packageType && (
              <>
                <span className="text-slate-300" aria-hidden="true">
                  ·
                </span>
                <span className="text-xs font-medium text-slate-600 tabular-nums">
                  {shipment.packageType} ({shipment.piecesWeight})
                </span>
              </>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <h2
              id="shipment-overview-heading"
              className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold tracking-tight text-[#0F172A]"
            >
              {shipment.trackingNumber}
            </h2>

            <div className="relative">
              <button
                type="button"
                onClick={handleCopy}
                aria-label={`Copy tracking number ${shipment.trackingNumber}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#10B981]" aria-hidden="true" />
                    <span className="text-[#065F46]">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="pt-1">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold tracking-wide">
              <PlaneTakeoff className="w-3.5 h-3.5 text-[#D97706] shrink-0" aria-hidden="true" />
              <span>{shipment.statusLabel}</span>
            </div>
          </div>

          <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-2xl pt-1">
            {shipment.statusSummary}
          </p>
        </div>

        <div className="lg:text-right shrink-0 lg:min-w-[280px] pt-4 lg:pt-0 border-t lg:border-t-0 lg:border-l border-slate-200 lg:pl-8">
          <div className="inline-flex lg:justify-end items-center gap-2 text-xs font-medium text-slate-500">
            <CalendarClock className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
            <span>Estimated Delivery</span>
          </div>
          <p className="mt-1.5 font-display text-xl sm:text-2xl font-bold text-[#0F172A] tabular-nums">
            {estimatedDelivery}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            4 business days transit · Signature on delivery
          </p>
        </div>
      </div>
    </section>
  );
}
