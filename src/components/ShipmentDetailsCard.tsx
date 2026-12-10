import { Check, Copy } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { Shipment } from '../types/shipment';

interface ShipmentDetailsCardProps {
  shipment: Shipment;
}

export function ShipmentDetailsCard({ shipment }: ShipmentDetailsCardProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
  }, [shipment.trackingNumber]);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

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

  const rows = [
    { label: 'Receiver Name', value: shipment.receiverName },
    { label: 'Origin', value: shipment.origin },
    ...(shipment.currentTransitLocation
      ? [
          {
            label: 'Current Transit Location',
            value: shipment.currentTransitLocation,
          },
        ]
      : []),
    { label: 'Final Destination', value: shipment.destination },
    { label: 'Service Level', value: shipment.serviceLevel },
    ...(shipment.packageType
      ? [{ label: 'Package Type', value: shipment.packageType }]
      : []),
    { label: 'Pieces / Weight', value: shipment.piecesWeight, tabular: true },
  ];

  return (
    <section
      aria-labelledby="shipment-details-heading"
      className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8"
    >
      <h3
        id="shipment-details-heading"
        className="font-display text-lg font-bold text-[#0F172A] pb-4 border-b border-slate-100"
      >
        Shipment &amp; Receiver Details
      </h3>

      <dl className="divide-y divide-slate-100">
        <div className="py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4">
          <dt className="text-xs font-medium text-slate-500 shrink-0">
            Tracking Number
          </dt>
          <dd className="flex items-center sm:justify-end gap-2">
            <span className="font-mono tabular-nums text-sm font-semibold text-[#0F172A]">
              {shipment.trackingNumber}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              aria-label={`Copy waybill ${shipment.trackingNumber}`}
              className="inline-flex items-center gap-1 px-2 py-1 rounded border border-slate-200 bg-slate-50 hover:bg-slate-100 text-[11px] font-semibold text-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3 h-3 text-[#059669]" aria-hidden="true" />
                  <span className="text-[#065F46]">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3 text-slate-500" aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </dd>
        </div>

        {rows.map((row) => (
          <div
            key={row.label}
            className="py-3.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4"
          >
            <dt className="text-xs font-medium text-slate-500 shrink-0">
              {row.label}
            </dt>
            <dd
              className={`text-sm font-medium text-[#0F172A] sm:text-right ${
                row.tabular ? 'tabular-nums' : ''
              }`}
            >
              {row.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
