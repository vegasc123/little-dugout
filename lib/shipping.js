// Shipping the customer pays, by number of pieces in the order (US only for now).
// PLACEHOLDER numbers: replace them with what USPS / UPS / FedEx really cost from Dynasty, or later swap this
// file for live carrier rates by destination. Amounts are in cents.
export const SHIPPING_TIERS = [
  { upTo: 2, cents: 899 },
  { upTo: 5, cents: 1299 },
  { upTo: Infinity, cents: 1899 },
];
export const SHIPPING_LABEL = 'Shipping within the US (USPS / UPS / FedEx)';
export function shippingFor(pieces) {
  return SHIPPING_TIERS.find((t) => pieces <= t.upTo).cents;
}
