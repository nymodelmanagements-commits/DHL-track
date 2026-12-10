import { useEffect, useMemo, useRef, useState } from 'react';
import { AddShipmentModal } from './components/AddShipmentModal';
import { Header, type InfoModalTopic } from './components/Header';
import { InfoModal } from './components/InfoModal';
import { NotFoundState } from './components/NotFoundState';
import { RouteProgressTracker } from './components/RouteProgressTracker';
import { ShipmentDetailsCard } from './components/ShipmentDetailsCard';
import { ShipmentOverviewCard } from './components/ShipmentOverviewCard';
import { TrackingSearch } from './components/TrackingSearch';
import { TravelHistoryTimeline } from './components/TravelHistoryTimeline';
import { DEFAULT_TRACKING_NUMBER, INITIAL_SHIPMENTS } from './data/shipments';
import type { Shipment } from './types/shipment';
import { findShipmentById, normalizeTrackingId } from './utils/tracking';

const STORAGE_KEY = 'aeroveloce_custom_shipments_v1';

function loadStoredShipments(): Record<string, Shipment> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, Shipment>;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export default function App() {
  const [customShipments, setCustomShipments] = useState<Record<string, Shipment>>(() =>
    loadStoredShipments()
  );
  const shipments = useMemo(
    () => ({ ...INITIAL_SHIPMENTS, ...customShipments }),
    [customShipments]
  );

  const [query, setQuery] = useState<string>(DEFAULT_TRACKING_NUMBER);
  const [submittedQuery, setSubmittedQuery] = useState<string>(DEFAULT_TRACKING_NUMBER);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);
  const [infoTopic, setInfoTopic] = useState<InfoModalTopic>(null);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const referenceDate = useMemo(() => new Date(), []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(customShipments));
    } catch {
      // Ignore storage write failure in restricted contexts
    }
  }, [customShipments]);

  const activeShipment = useMemo(
    () => findShipmentById(shipments, submittedQuery),
    [shipments, submittedQuery]
  );

  const quickShipments = useMemo(() => Object.values(shipments), [shipments]);

  const handleSubmitSearch = (rawValue: string) => {
    const normalized = normalizeTrackingId(rawValue);
    if (!normalized) {
      setValidationError('Please enter a tracking number to search.');
      return;
    }
    setValidationError(null);
    setQuery(normalized);
    setSubmittedQuery(normalized);
  };

  const handleResetToDefault = () => {
    setValidationError(null);
    setQuery(DEFAULT_TRACKING_NUMBER);
    setSubmittedQuery(DEFAULT_TRACKING_NUMBER);
  };

  const handleAddShipment = (shipment: Shipment) => {
    setCustomShipments((prev) => ({
      ...prev,
      [shipment.trackingNumber]: shipment,
    }));
    setValidationError(null);
    setQuery(shipment.trackingNumber);
    setSubmittedQuery(shipment.trackingNumber);
  };

  const handleFocusTrack = () => {
    searchInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    searchInputRef.current?.focus();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F1F5F9] text-[#0F172A]">
      <Header
        onFocusTrack={handleFocusTrack}
        onOpenInfo={(topic) => setInfoTopic(topic)}
        onOpenAddShipment={() => setIsAddModalOpen(true)}
      />

      <TrackingSearch
        query={query}
        onQueryChange={(val) => {
          setQuery(val);
          if (validationError) setValidationError(null);
        }}
        onSubmitSearch={handleSubmitSearch}
        quickShipments={quickShipments}
        activeTrackingNumber={activeShipment?.trackingNumber ?? null}
        validationError={validationError}
        inputRef={searchInputRef}
      />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 -mt-6 pb-16 space-y-6">
        {activeShipment ? (
          <>
            <ShipmentOverviewCard
              shipment={activeShipment}
              referenceDate={referenceDate}
            />

            <RouteProgressTracker shipment={activeShipment} />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-5">
                <ShipmentDetailsCard shipment={activeShipment} />
              </div>
              <div className="lg:col-span-7">
                <TravelHistoryTimeline
                  shipment={activeShipment}
                  referenceDate={referenceDate}
                />
              </div>
            </div>
          </>
        ) : (
          <NotFoundState
            searchedQuery={submittedQuery}
            onResetToDefault={handleResetToDefault}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p className="font-medium text-slate-600">
            AeroVeloce Express · International Air &amp; Priority Courier
          </p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setInfoTopic('standards')}
              className="hover:text-[#0F172A] transition-colors cursor-pointer"
            >
              Transit Standards
            </button>
            <button
              type="button"
              onClick={() => setInfoTopic('support')}
              className="hover:text-[#0F172A] transition-colors cursor-pointer"
            >
              Customs &amp; Support
            </button>
          </div>
        </div>
      </footer>

      <AddShipmentModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        existingShipments={shipments}
        onAddShipment={handleAddShipment}
      />

      <InfoModal topic={infoTopic} onClose={() => setInfoTopic(null)} />
    </div>
  );
}
