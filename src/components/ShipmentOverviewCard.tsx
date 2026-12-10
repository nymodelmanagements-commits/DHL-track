import {
  CalendarClock,
  Check,
  ChevronDown,
  Copy,
  PlaneTakeoff,
  ShieldAlert,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { Shipment } from '../types/shipment';
import {
  formatEstimatedDelivery,
  formatEstimatedDeliveryRange,
} from '../utils/tracking';

interface ShipmentOverviewCardProps {
  shipment: Shipment;
  referenceDate: Date;
}

export function ShipmentOverviewCard({
  shipment,
  referenceDate,
}: ShipmentOverviewCardProps) {
  const [copied, setCopied] = useState(false);
  const [clearanceOpen, setClearanceOpen] = useState(false);

  useEffect(() => {
    setCopied(false);
    setClearanceOpen(false);
  }, [shipment.trackingNumber]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shipment.trackingNumber);
      setCopied(true);
    } catch {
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

  const estimatedDelivery = shipment.estimatedBusinessDaysMax
    ? formatEstimatedDeliveryRange(
        referenceDate,
        shipment.estimatedBusinessDays,
        shipment.estimatedBusinessDaysMax
      )
    : formatEstimatedDelivery(
        referenceDate,
        shipment.estimatedBusinessDays,
        shipment.deliveryWindow
      );

  const isDelay = shipment.statusTone === 'delay' || shipment.statusTone === 'exception';

  return (
    <section
      aria-labelledby="shipment-overview-heading"
      className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 space-y-6"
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

            <button
              type="button"
              onClick={handleCopy}
              aria-label={`Copy tracking number ${shipment.trackingNumber}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#059669]" aria-hidden="true" />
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

          <div className="pt-1">
            <div
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-md border text-xs font-semibold tracking-wide ${
                isDelay
                  ? 'bg-[#FEF3C7] border-amber-300 text-amber-950'
                  : 'bg-amber-50 border-amber-200 text-amber-900'
              }`}
            >
              {isDelay ? (
                <ShieldAlert className="w-3.5 h-3.5 text-[#D97706] shrink-0" aria-hidden="true" />
              ) : (
                <PlaneTakeoff className="w-3.5 h-3.5 text-[#D97706] shrink-0" aria-hidden="true" />
              )}
              <span>{shipment.statusLabel}</span>
            </div>
          </div>

          <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-2xl pt-1">
            {shipment.statusSummary}
          </p>
        </div>

        <div className="lg:text-right shrink-0 lg:min-w-[300px] pt-4 lg:pt-0 border-t lg:border-t-0 lg:border-l border-slate-200 lg:pl-8">
          <div className="inline-flex lg:justify-end items-center gap-2 text-xs font-medium text-slate-500">
            <CalendarClock className="w-4 h-4 text-[#D97706]" aria-hidden="true" />
            <span>Estimated Delivery</span>
          </div>
          <p className="mt-1.5 font-display text-xl sm:text-2xl font-bold text-[#0F172A] tabular-nums">
            {estimatedDelivery}
          </p>
          <p className="mt-1 text-xs font-medium text-amber-800">
            {shipment.deliveryStatusNote ??
              '4 business days transit · Signature on delivery'}
          </p>
        </div>
      </div>

      {shipment.clearanceAlert && (
        <div
          role="region"
          aria-labelledby="clearance-alert-heading"
          className="rounded-xl bg-[#FEF3C7] border border-amber-300 p-5 sm:p-6"
        >
          <div className="flex items-start gap-3.5">
            <div className="mt-0.5 p-2 rounded-lg bg-amber-200/70 text-[#B45309] shrink-0">
              <ShieldAlert className="w-5 h-5" aria-hidden="true" />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <h3
                  id="clearance-alert-heading"
                  className="font-display text-base sm:text-lg font-bold text-amber-950"
                >
                  {shipment.clearanceAlert.headline}
                </h3>
                <span className="font-mono tabular-nums text-xs font-semibold text-amber-900 bg-white/80 border border-amber-300 rounded px-2.5 py-1 whitespace-nowrap shrink-0 self-start sm:self-auto">
                  Manifest: {shipment.clearanceAlert.manifestRef}
                </span>
              </div>

              <p className="mt-2 text-sm text-amber-950/90 leading-relaxed">
                {shipment.clearanceAlert.explanation}
              </p>

              <div className="mt-4">
                <button
                  type="button"
                  aria-expanded={clearanceOpen}
                  aria-controls="clearance-details-panel"
                  onClick={() => setClearanceOpen((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-amber-950 hover:text-amber-800 underline underline-offset-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97706] rounded"
                >
                  <span>
                    {clearanceOpen
                      ? 'Hide Clearance Details'
                      : 'View Clearance Details'}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-150 ${
                      clearanceOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {clearanceOpen && (
                  <div
                    id="clearance-details-panel"
                    className="mt-3 pt-3 border-t border-amber-300/70 space-y-2"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider text-amber-900">
                      International Export &amp; Transshipment Inspection Procedures
                    </p>
                    <ul className="space-y-1.5 text-sm text-amber-950/90 list-disc pl-5">
                      {shipment.clearanceAlert.inspectionDetails.map((item) => (
                        <li key={item} className="leading-relaxed">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
