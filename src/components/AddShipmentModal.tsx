import { X } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import type { NewShipmentInput, Shipment } from '../types/shipment';
import { createCustomShipment, validateNewShipmentInput } from '../utils/tracking';

interface AddShipmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  existingShipments: Record<string, Shipment>;
  onAddShipment: (shipment: Shipment) => void;
}

const INITIAL_FORM: NewShipmentInput = {
  trackingNumber: '',
  receiverName: '',
  origin: '',
  destination: '',
  serviceLevel: 'International Priority Express',
  packageType: '',
  piecesWeight: '1 Piece • 1.8 kg',
  statusSummary: '',
};

export function AddShipmentModal({
  isOpen,
  onClose,
  existingShipments,
  onAddShipment,
}: AddShipmentModalProps) {
  const [form, setForm] = useState<NewShipmentInput>(INITIAL_FORM);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateNewShipmentInput(form, existingShipments);
    if (!validation.valid) {
      setError(validation.error);
      return;
    }

    const shipment = createCustomShipment(form);
    onAddShipment(shipment);
    setForm(INITIAL_FORM);
    setError(null);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-shipment-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-xl border border-slate-200 w-full max-w-lg shadow-xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <h2
            id="add-shipment-title"
            className="font-display text-lg font-bold text-[#0F172A]"
          >
            Add Shipment to Tracker
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Add Shipment dialog"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4" noValidate>
          {error && (
            <div
              role="alert"
              className="rounded-lg bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-medium text-red-800"
            >
              {error}
            </div>
          )}

          <div>
            <label
              htmlFor="new-tracking-id"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Tracking Number
            </label>
            <input
              id="new-tracking-id"
              type="text"
              required
              value={form.trackingNumber}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, trackingNumber: e.target.value }))
              }
              placeholder="e.g., AV-904112840-CH"
              className="w-full h-10 px-3 rounded-lg border border-slate-300 font-mono text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="new-receiver"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Receiver Name
              </label>
              <input
                id="new-receiver"
                type="text"
                required
                value={form.receiverName}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, receiverName: e.target.value }))
                }
                placeholder="Full name"
                className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              />
            </div>

            <div>
              <label
                htmlFor="new-package-type"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Package Type
              </label>
              <input
                id="new-package-type"
                type="text"
                value={form.packageType ?? ''}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, packageType: e.target.value }))
                }
                placeholder="e.g., Briefcase, Box"
                className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              />
            </div>

            <div>
              <label
                htmlFor="new-weight"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Pieces / Weight
              </label>
              <input
                id="new-weight"
                type="text"
                value={form.piecesWeight}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, piecesWeight: e.target.value }))
                }
                placeholder="1 Piece • 1.8 kg"
                className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="new-origin"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Origin City &amp; Country
            </label>
            <input
              id="new-origin"
              type="text"
              required
              value={form.origin}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, origin: e.target.value }))
              }
              placeholder="e.g., Geneva, Switzerland (CH)"
              className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            />
          </div>

          <div>
            <label
              htmlFor="new-destination"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Final Destination Address
            </label>
            <input
              id="new-destination"
              type="text"
              required
              value={form.destination}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, destination: e.target.value }))
              }
              placeholder="Street address, city, postal code, country"
              className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            />
          </div>

          <div className="pt-2 flex items-center justify-end gap-3 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-[#0F172A] hover:bg-slate-800 text-white text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
            >
              Save &amp; Track
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
