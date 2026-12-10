import type { Shipment } from '../types/shipment';

/**
 * Primary AeroVeloce Express shipment database.
 * Edit or append entries keyed by uppercase tracking number to modify locations, dates, or statuses.
 */
export const DEFAULT_TRACKING_NUMBER = 'AV-849203715-CH';

export const INITIAL_SHIPMENTS: Record<string, Shipment> = {
  'AV-849203715-CH': {
    trackingNumber: 'AV-849203715-CH',
    statusLabel: 'CLEARANCE DELAY — HELD AT EUROPEAN TRANSIT HUB',
    statusTone: 'delay',
    statusSummary:
      'Shipment held for international border clearance at Leipzig International Air Hub prior to transatlantic departure.',
    currentLocationNotice:
      'Held at Leipzig International Air Hub, Germany (DE) — Has not yet entered Canada.',
    estimatedBusinessDays: 5,
    estimatedBusinessDaysMax: 6,
    deliveryWindow: 'by 6:00 PM',
    deliveryStatusNote:
      'Estimated delivery subject to customs release at Leipzig Hub.',
    receiverName: 'Ross Nicol',
    origin: 'Zurich, Switzerland (CH)',
    currentTransitLocation: 'Leipzig International Air Hub, Germany (DE)',
    destination: '4342 Desert Lake Road, Verona, Ontario, K0H 2W0, Canada',
    serviceLevel: 'International Priority Express (Dutiable)',
    packageType: 'Briefcase',
    piecesWeight: '1 Piece • 26 kg',
    clearanceAlert: {
      headline:
        'Shipment held for international border clearance — Leipzig, Germany',
      explanation:
        'Your shipment has departed Switzerland and arrived at our European Air Hub in Leipzig, Germany. It is currently held for mandatory international border security and customs documentation verification prior to transatlantic departure to Canada. It has not yet entered Canada.',
      manifestRef: 'EU-TRN-774819-DE',
      inspectionDetails: [
        'Non-EU origin freight (Switzerland) requires mandatory T1 export transit and security screening upon entering the European air cargo gateway in Leipzig.',
        'Outbound customs officers are verifying commercial declaration values, sender/receiver manifest records, and aviation security clearance before loading onto the Canada-bound freighter.',
        'Once released under manifest EU-TRN-774819-DE, the shipment will board the next scheduled transatlantic cargo flight to Ontario Gateway (YYZ) with no receiver action currently required.',
      ],
    },
    stages: [
      {
        id: 'origin',
        label: 'Origin Departed',
        location: 'Zurich, Switzerland',
        state: 'completed',
        statusText: 'Completed',
      },
      {
        id: 'hub',
        label: 'European Air Hub & Border Clearance',
        location: 'Leipzig, Germany',
        state: 'hold',
        statusText: 'Active Hold / Delayed',
      },
      {
        id: 'arrival',
        label: 'International Arrival',
        location: 'Ontario Gateway, Canada',
        state: 'pending',
        statusText: 'Pending — Not yet in Canada',
      },
      {
        id: 'delivery',
        label: 'Out for Delivery',
        location: 'Verona, ON, Canada',
        state: 'pending',
        statusText: 'Pending',
      },
    ],
    events: [
      {
        id: 'evt-5',
        title: 'Border clearance delay — Held for customs inspection',
        location: 'LEIPZIG HUB - GERMANY',
        note: 'Shipment detained at European export gateway for mandatory border compliance and manifest verification. Awaiting customs release before transatlantic flight.',
        hoursAgo: 2.5,
        highlight: 'delay',
      },
      {
        id: 'evt-4',
        title: 'Arrived at European Sort & Air Hub',
        location: 'LEIPZIG HUB - GERMANY',
        note: 'Unloaded from intra-European cargo flight; transferred to international outbound customs zone.',
        hoursAgo: 11.5,
      },
      {
        id: 'evt-3',
        title: 'Departed origin facility & left Switzerland',
        location: 'ZURICH - SWITZERLAND',
        note: 'Departed Zurich Airport (ZRH) en route to European main hub.',
        hoursAgo: 18.25,
      },
      {
        id: 'evt-2',
        title: 'Processed at origin export facility',
        location: 'ZURICH - SWITZERLAND',
        hoursAgo: 26.5,
      },
      {
        id: 'evt-1',
        title: 'Shipment picked up by courier',
        location: 'ZURICH - SWITZERLAND',
        hoursAgo: 35.75,
      },
    ],
  },
};
