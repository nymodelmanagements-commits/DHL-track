import {
  AlertTriangle,
  Check,
  CircleDot,
  MapPin,
  Plane,
  Truck,
} from 'lucide-react';
import type { RouteStage, Shipment } from '../types/shipment';

interface RouteProgressTrackerProps {
  shipment: Shipment;
}

function getStageIcon(stage: RouteStage, index: number) {
  if (stage.state === 'completed') {
    return <Check className="w-4 h-4 text-white" aria-hidden="true" />;
  }
  if (stage.state === 'hold') {
    return <AlertTriangle className="w-4 h-4 text-white" aria-hidden="true" />;
  }
  if (stage.state === 'active' && index === 1) {
    return <Plane className="w-4 h-4 text-[#0F172A]" aria-hidden="true" />;
  }
  if (index === 2) {
    return <MapPin className="w-4 h-4 text-slate-400" aria-hidden="true" />;
  }
  if (index === 3) {
    return <Truck className="w-4 h-4 text-slate-400" aria-hidden="true" />;
  }
  return <CircleDot className="w-4 h-4 text-slate-400" aria-hidden="true" />;
}

export function RouteProgressTracker({ shipment }: RouteProgressTrackerProps) {
  const completedCount = shipment.stages.filter(
    (s) => s.state === 'completed'
  ).length;
  const hasHold = shipment.stages.some((s) => s.state === 'hold');

  return (
    <section
      aria-labelledby="route-progress-heading"
      className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-6 border-b border-slate-100">
        <div>
          <h3
            id="route-progress-heading"
            className="font-display text-lg font-bold text-[#0F172A]"
          >
            International Route Progress
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            {shipment.currentLocationNotice}
          </p>
        </div>
        <div className="text-xs font-medium text-slate-600 tabular-nums whitespace-nowrap shrink-0">
          Stage {completedCount} of {shipment.stages.length} Completed
          {hasHold ? ' · Customs Hold Active' : ''}
        </div>
      </div>

      {/* Desktop / Tablet Horizontal Stepper */}
      <div className="hidden md:block pt-8 pb-2">
        <div className="grid grid-cols-4 relative">
          {shipment.stages.map((stage, index) => {
            const isLast = index === shipment.stages.length - 1;
            const isCompleted = stage.state === 'completed';
            const isHold = stage.state === 'hold';
            const isActive = stage.state === 'active';
            const isHighlighted = isHold || isActive;

            const lineColor = isCompleted ? 'bg-[#059669]' : 'bg-slate-200';

            return (
              <div
                key={stage.id}
                className="relative flex flex-col items-center text-center px-3"
              >
                {!isLast && (
                  <div
                    aria-hidden="true"
                    className={`absolute top-5 left-1/2 w-full h-0.5 ${lineColor}`}
                  />
                )}

                <div className="relative z-10 flex items-center justify-center">
                  {isHighlighted && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-[#D97706]/40 animate-hub-ring"
                    />
                  )}
                  <div
                    className={`relative w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors ${
                      isCompleted
                        ? 'bg-[#059669] border-[#059669]'
                        : isHold
                        ? 'bg-[#D97706] border-[#D97706]'
                        : isActive
                        ? 'bg-[#F59E0B] border-[#F59E0B]'
                        : 'bg-white border-slate-300'
                    }`}
                  >
                    {getStageIcon(stage, index)}
                  </div>
                </div>

                <div className="mt-4 space-y-1">
                  <div className="text-sm font-semibold text-[#0F172A]">
                    {stage.label}
                  </div>
                  <div className="text-xs font-medium text-slate-600">
                    {stage.location}
                  </div>
                  <div
                    className={`text-xs font-semibold pt-0.5 ${
                      isCompleted
                        ? 'text-[#059669]'
                        : isHold || isActive
                        ? 'text-[#B45309]'
                        : 'text-slate-400'
                    }`}
                  >
                    {stage.statusText}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile Vertical Stepper */}
      <div className="md:hidden pt-6 space-y-5">
        {shipment.stages.map((stage, index) => {
          const isLast = index === shipment.stages.length - 1;
          const isCompleted = stage.state === 'completed';
          const isHold = stage.state === 'hold';
          const isActive = stage.state === 'active';
          const isHighlighted = isHold || isActive;

          return (
            <div key={stage.id} className="relative flex items-start gap-4">
              {!isLast && (
                <div
                  aria-hidden="true"
                  className={`absolute left-4 top-9 bottom-[-20px] w-0.5 ${
                    isCompleted ? 'bg-[#059669]' : 'bg-slate-200'
                  }`}
                />
              )}
              <div className="relative shrink-0 mt-0.5">
                {isHighlighted && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-[#D97706]/40 animate-hub-ring"
                  />
                )}
                <div
                  className={`relative w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                    isCompleted
                      ? 'bg-[#059669] border-[#059669]'
                      : isHold
                      ? 'bg-[#D97706] border-[#D97706]'
                      : isActive
                      ? 'bg-[#F59E0B] border-[#F59E0B]'
                      : 'bg-white border-slate-300'
                  }`}
                >
                  {getStageIcon(stage, index)}
                </div>
              </div>
              <div className="min-w-0 flex-1 pb-1">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-sm font-semibold text-[#0F172A]">
                    {stage.label}
                  </span>
                  <span
                    className={`text-xs font-semibold text-right shrink-0 ${
                      isCompleted
                        ? 'text-[#059669]'
                        : isHighlighted
                        ? 'text-[#B45309]'
                        : 'text-slate-400'
                    }`}
                  >
                    {stage.statusText}
                  </span>
                </div>
                <p className="text-xs text-slate-600 mt-0.5">{stage.location}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
