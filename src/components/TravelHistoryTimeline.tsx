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
          Detailed Travel History
        </h3>
        <span className="text-xs font-medium text-slate-500 tabular-nums">
          {shipment.events.length} Scans Recorded
        </span>
      </div>

      <ol className="mt-6 space-y-6">
        {shipment.events.map((event, index) => {
          const isLatest = index === 0;
          const isLast = index === shipment.events.length - 1;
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
                    isLatest
                      ? 'bg-[#F59E0B] border-amber-200'
                      : 'bg-white border-[#10B981]'
                  }`}
                />
              </div>

              <div className="flex-1 min-w-0 pb-1">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4">
                  <h4
                    className={`text-sm sm:text-base font-semibold ${
                      isLatest ? 'text-[#0F172A]' : 'text-slate-800'
                    }`}
                  >
                    {event.title}
                  </h4>
                  <time className="font-mono tabular-nums text-xs text-slate-500 whitespace-nowrap shrink-0">
                    {dateLabel} · {timeLabel}
                  </time>
                </div>

                <p className="mt-1 text-xs font-semibold tracking-wide text-slate-500">
                  {event.location}
                </p>

                {event.note && (
                  <p className="mt-2 text-sm text-slate-600 bg-slate-50 border border-slate-200/80 rounded-lg px-3.5 py-2.5">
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
