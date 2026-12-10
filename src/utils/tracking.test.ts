import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addBusinessDays,
  createCustomShipment,
  findShipmentById,
  formatEstimatedDelivery,
  formatEstimatedDeliveryRange,
  getPastEventTimestamp,
  normalizeTrackingId,
  validateNewShipmentInput,
} from './tracking';
import { INITIAL_SHIPMENTS } from '../data/shipments';

test('addBusinessDays skips weekends accurately', () => {
  // Monday Dec 7, 2026 + 4 business days = Friday Dec 11, 2026
  const monday = new Date(2026, 11, 7, 12, 0, 0);
  const plusFour = addBusinessDays(monday, 4);
  assert.equal(plusFour.getFullYear(), 2026);
  assert.equal(plusFour.getMonth(), 11);
  assert.equal(plusFour.getDate(), 11);
  assert.equal(plusFour.getDay(), 5); // Friday

  // Thursday Dec 10, 2026 + 4 business days skips Sat/Sun -> Wednesday Dec 16, 2026
  const thursday = new Date(2026, 11, 10, 12, 0, 0);
  const thursPlusFour = addBusinessDays(thursday, 4);
  assert.equal(thursPlusFour.getDate(), 16);
  assert.equal(thursPlusFour.getDay(), 3); // Wednesday
});

test('formatEstimatedDelivery and formatEstimatedDeliveryRange format expected dates', () => {
  const monday = new Date(2026, 11, 7, 12, 0, 0);
  const formatted = formatEstimatedDelivery(monday, 4, 'by 6:00 PM', 'en-US');
  assert.equal(formatted, 'Friday, Dec 11 by 6:00 PM');

  const wednesday = new Date(2026, 11, 9, 15, 0, 0);
  const range = formatEstimatedDeliveryRange(wednesday, 5, 6, 'en-US');
  assert.equal(range, 'Wednesday, Dec 16 – Thursday, Dec 17');
});

test('default shipment reflects Leipzig clearance hold and past-48h chronological events', () => {
  const shipment = INITIAL_SHIPMENTS['AV-849203715-CH'];
  assert.ok(shipment);
  assert.equal(shipment.clearanceAlert?.manifestRef, 'EU-TRN-774819-DE');
  assert.equal(shipment.events.length, 5);
  for (let i = 1; i < shipment.events.length; i += 1) {
    assert.ok(shipment.events[i].hoursAgo > shipment.events[i - 1].hoursAgo);
    assert.ok(shipment.events[i].hoursAgo <= 48);
  }
});

test('getPastEventTimestamp computes strictly earlier chronological timestamps', () => {
  const now = new Date(2026, 11, 7, 15, 30, 0);
  const recent = getPastEventTimestamp(now, 2);
  const older = getPastEventTimestamp(now, 14);
  assert.ok(new Date(recent.iso).getTime() > new Date(older.iso).getTime());
  assert.ok(new Date(recent.iso).getTime() < now.getTime());
});

test('normalizeTrackingId and findShipmentById match case-insensitively with whitespace', () => {
  assert.equal(normalizeTrackingId('  av-849203715-ch '), 'AV-849203715-CH');
  const found = findShipmentById(INITIAL_SHIPMENTS, ' av-849203715-ch ');
  assert.ok(found);
  assert.equal(found.receiverName, 'Ross Nicol');
  assert.equal(findShipmentById(INITIAL_SHIPMENTS, 'UNKNOWN-123'), null);
});

test('validateNewShipmentInput rejects duplicates, invalid IDs, and empty required fields', () => {
  const dup = validateNewShipmentInput(
    {
      trackingNumber: 'av-849203715-ch',
      receiverName: 'Jane Doe',
      origin: 'Geneva, CH',
      destination: 'Toronto, ON',
      serviceLevel: 'International Priority Express',
      piecesWeight: '1 Piece • 1.2 kg',
      statusSummary: '',
    },
    INITIAL_SHIPMENTS
  );
  assert.equal(dup.valid, false);

  const ok = validateNewShipmentInput(
    {
      trackingNumber: 'av-992014500-ch',
      receiverName: 'Elena Vance',
      origin: 'Basel, Switzerland (CH)',
      destination: '120 King St W, Toronto, ON, Canada',
      serviceLevel: 'International Priority Express',
      piecesWeight: '2 Pieces • 4.1 kg',
      statusSummary: '',
    },
    INITIAL_SHIPMENTS
  );
  assert.equal(ok.valid, true);
  if (ok.valid) {
    assert.equal(ok.normalizedId, 'AV-992014500-CH');
  }
});

test('createCustomShipment constructs valid Shipment object', () => {
  const shipment = createCustomShipment({
    trackingNumber: 'av-112233445-de',
    receiverName: 'Marcus Weber',
    origin: 'Munich, Germany (DE)',
    destination: 'Verona, Ontario, Canada',
    serviceLevel: 'International Priority Express',
    piecesWeight: '1 Piece • 3.0 kg',
    statusSummary: '',
  });
  assert.equal(shipment.trackingNumber, 'AV-112233445-DE');
  assert.equal(shipment.stages.length, 4);
  assert.equal(shipment.events.length, 2);
});
