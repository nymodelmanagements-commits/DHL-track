import type { NewShipmentInput, Shipment } from '../types/shipment';

/**
 * Adds a specified number of business days (Mon-Fri) to a given date,
 * preserving local calendar day without mutating the input Date.
 */
export function addBusinessDays(startDate: Date, businessDays: number): Date {
  const result = new Date(startDate.getTime());
  if (businessDays <= 0) {
    return result;
  }

  let added = 0;
  while (added < businessDays) {
    result.setDate(result.getDate() + 1);
    const dayOfWeek = result.getDay();
    if (dayOfWeek !== 0 && dayOfWeek !== 6) {
      added += 1;
    }
  }
  return result;
}

/**
 * Formats an estimated delivery window string such as
 * "Friday, Dec 11 by 6:00 PM" from a base date and business day offset.
 */
export function formatEstimatedDelivery(
  baseDate: Date,
  businessDays: number,
  deliveryWindow = 'by 6:00 PM',
  locale = 'en-US'
): string {
  const target = addBusinessDays(baseDate, businessDays);
  const weekday = new Intl.DateTimeFormat(locale, { weekday: 'long' }).format(target);
  const monthDay = new Intl.DateTimeFormat(locale, {
    month: 'short',
    day: 'numeric',
  }).format(target);
  return `${weekday}, ${monthDay} ${deliveryWindow}`;
}

/**
 * Formats a realistic multi-day delivery window (e.g. 5-6 business days)
 * such as "Wednesday, Dec 16 – Thursday, Dec 17".
 */
export function formatEstimatedDeliveryRange(
  baseDate: Date,
  minBusinessDays: number,
  maxBusinessDays: number,
  locale = 'en-US'
): string {
  const start = addBusinessDays(baseDate, minBusinessDays);
  const end = addBusinessDays(baseDate, maxBusinessDays);

  const fmt = (d: Date) => {
    const weekday = new Intl.DateTimeFormat(locale, { weekday: 'long' }).format(d);
    const monthDay = new Intl.DateTimeFormat(locale, {
      month: 'short',
      day: 'numeric',
    }).format(d);
    return `${weekday}, ${monthDay}`;
  };

  return `${fmt(start)} – ${fmt(end)}`;
}

/**
 * Computes a realistic past timestamp within the last 24 hours from a base date.
 */
export function getPastEventTimestamp(
  baseDate: Date,
  hoursAgo: number,
  locale = 'en-US'
): { dateLabel: string; timeLabel: string; iso: string } {
  const eventDate = new Date(baseDate.getTime() - hoursAgo * 60 * 60 * 1000);
  const dateLabel = new Intl.DateTimeFormat(locale, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(eventDate);
  const timeLabel = new Intl.DateTimeFormat(locale, {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(eventDate);

  return {
    dateLabel,
    timeLabel,
    iso: eventDate.toISOString(),
  };
}

export function normalizeTrackingId(raw: string): string {
  return raw.trim().toUpperCase();
}

export function findShipmentById(
  shipments: Record<string, Shipment>,
  query: string
): Shipment | null {
  const normalized = normalizeTrackingId(query);
  if (!normalized) {
    return null;
  }
  return shipments[normalized] ?? null;
}

export function validateNewShipmentInput(
  input: NewShipmentInput,
  existingShipments: Record<string, Shipment>
): { valid: true; normalizedId: string } | { valid: false; error: string } {
  const normalizedId = normalizeTrackingId(input.trackingNumber);
  if (!normalizedId || normalizedId.length < 5) {
    return {
      valid: false,
      error: 'Please enter a tracking ID of at least 5 characters (e.g., AV-904112840-CH).',
    };
  }
  if (!/^[A-Z0-9-]+$/.test(normalizedId)) {
    return {
      valid: false,
      error: 'Tracking ID may only contain letters, numbers, and hyphens.',
    };
  }
  if (existingShipments[normalizedId]) {
    return {
      valid: false,
      error: `Shipment ${normalizedId} already exists in your tracker.`,
    };
  }
  if (!input.receiverName.trim()) {
    return { valid: false, error: 'Receiver name is required.' };
  }
  if (!input.origin.trim()) {
    return { valid: false, error: 'Origin location is required.' };
  }
  if (!input.destination.trim()) {
    return { valid: false, error: 'Final destination address is required.' };
  }
  return { valid: true, normalizedId };
}

export function createCustomShipment(input: NewShipmentInput): Shipment {
  const trackingNumber = normalizeTrackingId(input.trackingNumber);
  const origin = input.origin.trim();
  const destination = input.destination.trim();
  const summary =
    input.statusSummary.trim() ||
    `Shipment registered at ${origin} — Scheduled for international dispatch.`;

  return {
    trackingNumber,
    statusLabel: 'IN TRANSIT — AT ORIGIN FACILITY',
    statusTone: 'transit',
    statusSummary: summary,
    currentLocationNotice: `Current Location: ${origin} · Awaiting international departure.`,
    estimatedBusinessDays: 4,
    deliveryWindow: 'by 6:00 PM',
    receiverName: input.receiverName.trim(),
    origin,
    destination,
    serviceLevel: input.serviceLevel.trim() || 'International Priority Express',
    packageType: input.packageType?.trim() || 'Parcel',
    piecesWeight: input.piecesWeight.trim() || '1 Piece • 1.8 kg',
    isCustom: true,
    stages: [
      {
        id: 'origin',
        label: 'Origin',
        location: origin,
        state: 'completed',
        statusText: 'Completed',
      },
      {
        id: 'hub',
        label: 'Regional Transit Hub',
        location: 'Regional Hub',
        state: 'active',
        statusText: 'Ready for Dispatch',
      },
      {
        id: 'arrival',
        label: 'Destination Gateway',
        location: 'Customs Clearance',
        state: 'pending',
        statusText: 'Pending',
      },
      {
        id: 'delivery',
        label: 'Out for Delivery',
        location: destination,
        state: 'pending',
        statusText: 'Pending',
      },
    ],
    events: [
      {
        id: 'evt-1',
        title: 'Shipment processed at origin facility',
        location: origin.toUpperCase(),
        note: 'Sorted and cleared for next scheduled international linehaul.',
        hoursAgo: 1.5,
      },
      {
        id: 'evt-2',
        title: 'Shipping label created & electronic info received',
        location: origin.toUpperCase(),
        hoursAgo: 5,
      },
    ],
  };
}
