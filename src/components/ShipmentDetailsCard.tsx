import type { Shipment } from '../types/shipment';

interface ShipmentDetailsCardProps {
  shipment: Shipment;
}

export function ShipmentDetailsCard({ shipment }: ShipmentDetailsCardProps) {
  const rows = [
    { label: 'Receiver Name', value: shipment.receiverName },
    { label: 'Origin', value: shipment.origin },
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
