import type { Shipment } from '../types/shipment';

/**
 * Primary AeroVeloce Express shipment database.
 * Edit or append entries keyed by uppercase tracking number to add more shipments.
 */
export const DEFAULT_TRACKING_NUMBER = 'AV-849203715-CH';

export const INITIAL_SHIPMENTS: Record<string, Shipment> = {
  'AV-849203715-CH': {
    trackingNumber: 'AV-849203715-CH',
    statusLabel: 'IN TRANSIT — AT ORIGIN FACILITY',
    statusTone: 'transit',
    statusSummary:
      'Processed at Zurich Export Facility — Ready for departure to European Transit Hub.',
    currentLocationNotice:
      'Currently in Zurich, Switzerland (Export Facility) — Shipment has not yet departed for Canada.',
    estimatedBusinessDays: 4,
    deliveryWindow: 'by 6:00 PM',
    receiverName: 'Ross Nicol',
    origin: 'Zurich, Switzerland (CH)',
    destination: '4342 Desert Lake Road, Verona, Ontario, K0H 2W0, Canada',
    serviceLevel: 'International Priority Express',
    packageType: 'Briefcase',
    piecesWeight: '1 Piece • 26 kg',
    stages: [
      {
        id: 'origin',
        label: 'Origin',
        location: 'Zurich, CH',
        state: 'completed',
        statusText: 'Completed',
      },
      {
        id: 'hub',
        label: 'European Hub',
        location: 'Frankfurt / Leipzig, EU',
        state: 'active',
        statusText: 'Ready for Dispatch',
      },
      {
        id: 'arrival',
        label: 'International Arrival',
        location: 'Ontario, CA',
        state: 'pending',
        statusText: 'Pending',
      },
      {
        id: 'delivery',
        label: 'Out for Delivery',
        location: 'Verona, ON',
        state: 'pending',
        statusText: 'Pending',
      },
    ],
    events: [
      {
        id: 'evt-4',
        title: 'Shipment processed at export facility',
        location: 'ZURICH - SWITZERLAND',
        note: 'Sorted and cleared for next scheduled flight to European regional hub.',
        hoursAgo: 1.5,
      },
      {
        id: 'evt-3',
        title: 'Arrived at origin sort facility',
        location: 'ZURICH - SWITZERLAND',
        hoursAgo: 6.25,
      },
      {
        id: 'evt-2',
        title: 'Shipment picked up by courier',
        location: 'ZURICH - SWITZERLAND',
        hoursAgo: 11.5,
      },
      {
        id: 'evt-1',
        title: 'Shipping label created & electronic info received',
        location: 'ZURICH - SWITZERLAND',
        hoursAgo: 19.75,
      },
    ],
  },
};
