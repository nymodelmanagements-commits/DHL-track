import type { Shipment } from '../types/shipment';
import { getPastEventTimestamp } from '../utils/tracking';

interface TravelHistoryTimelineProps {
  shipment: Shipment;
  referenceDate: Date;
}

export function TravelHistoryTimeline({
  shipment,
  referenceDate,
}: TravelHistoryTimelineProps) {
  return (
    <section
      aria-labelledby="travel-history-heading"
      className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8"
    >
      <div className="flex items-center justify-between gap-4 pb-5 border-b border-slate-100">
        <h3
          id="travel-history-heading"
          className="font-display text-lg font-bold text-[#0F172A]"
        >
          Detailed Travel &amp; Clearance History
        </h3>
        <span className="text-xs font-medium text-slate-500 tabular-nums">
          {shipment.events.length} Scans Recorded
        </span>
      </div>

      <ol className="mt-6 space-y-6">
        {shipment.events.map((event, index) => {
          const isLatest = index === 0;
          const isLast = index === shipment.events.length - 1;
          const isDelayEvent = event.highlight === 'delay' || (isLatest && shipment.statusTone === 'delay');
          const { dateLabel, timeLabel } = getPastEventTimestamp(
            referenceDate,
            event.hoursAgo
          );

          return (
            <li key={event.id} className="relative flex gap-4 sm:gap-6">
              {!isLast && (
                <div
                  aria-hidden="true"
                  className="absolute left-[7px] top-4 bottom-[-24px] w-px bg-slate-200"
                />
              )}

              <div className="relative z-10 mt-1.5 shrink-0">
                <div
                  className={`w-4 h-4 rounded-full border-2 ${
                    isDelayEvent
                      ? 'bg-[#D97706] border-amber-200'
                      : isLatest
                      ? 'bg-[#F59E0B] border-amber-200'
                      : 'bg-white border-[#059669]'
                  }`}
                />
              </div>

              <div className="flex-1 min-w-0 pb-1">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4">
                  <h4
                    className={`text-sm sm:text-base font-semibold ${
                      isDelayEvent
                        ? 'text-amber-950'
                        : isLatest
                        ? 'text-[#0F172A]'
                        : 'text-slate-800'
                    }`}
                  >
                    {event.title}
                  </h4>
                  <time className="font-mono tabular-nums text-xs text-slate-500 whitespace-nowrap shrink-0">
                    {dateLabel} · {timeLabel}
                  </time>
                </div>

                <p
                  className={`mt-1 text-xs font-semibold tracking-wide ${
                    isDelayEvent ? 'text-[#B45309]' : 'text-slate-500'
                  }`}
                >
                  {event.location}
                </p>

                {event.note && (
                  <p
                    className={`mt-2 text-sm rounded-lg px-3.5 py-2.5 border ${
                      isDelayEvent
                        ? 'bg-[#FEF3C7] border-amber-300 text-amber-950'
                        : 'bg-slate-50 border-slate-200/80 text-slate-600'
                    }`}
                  >
                    {event.note}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
