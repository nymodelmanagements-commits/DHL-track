export type StageState = 'completed' | 'active' | 'hold' | 'pending';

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
  highlight?: 'delay' | 'normal';
}

export interface ClearanceAlert {
  headline: string;
  explanation: string;
  manifestRef: string;
  inspectionDetails: string[];
}

export interface Shipment {
  trackingNumber: string;
  statusLabel: string;
  statusTone: 'transit' | 'delay' | 'delivered' | 'exception';
  statusSummary: string;
  currentLocationNotice: string;
  estimatedBusinessDays: number;
  estimatedBusinessDaysMax?: number;
  deliveryWindow: string;
  deliveryStatusNote?: string;
  receiverName: string;
  origin: string;
  currentTransitLocation?: string;
  destination: string;
  serviceLevel: string;
  packageType?: string;
  piecesWeight: string;
  clearanceAlert?: ClearanceAlert;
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
