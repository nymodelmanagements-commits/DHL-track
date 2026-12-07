export type StageState = 'completed' | 'active' | 'pending';

export interface RouteStage {
  id: string;
  label: string;
  location: string;
  state: StageState;
  statusText: string;
}

export interface TravelEvent {
  id: string;
  title: string;
  location: string;
  note?: string;
  hoursAgo: number;
}

export interface Shipment {
  trackingNumber: string;
  statusLabel: string;
  statusTone: 'transit' | 'delivered' | 'exception';
  statusSummary: string;
  currentLocationNotice: string;
  estimatedBusinessDays: number;
  deliveryWindow: string;
  receiverName: string;
  origin: string;
  destination: string;
  serviceLevel: string;
  packageType?: string;
  piecesWeight: string;
  stages: RouteStage[];
  events: TravelEvent[];
  isCustom?: boolean;
}

export interface NewShipmentInput {
  trackingNumber: string;
  receiverName: string;
  origin: string;
  destination: string;
  serviceLevel: string;
  packageType?: string;
  piecesWeight: string;
  statusSummary: string;
}
