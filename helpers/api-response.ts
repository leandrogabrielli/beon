export function readToken(payload: unknown): string {
  if (!isRecord(payload) || typeof payload.token !== 'string' || payload.token.length === 0) {
    throw new Error('Authentication response did not contain a token.');
  }

  return payload.token;
}

export function readBookingId(payload: unknown): number {
  if (!isRecord(payload) || typeof payload.bookingid !== 'number' || !Number.isInteger(payload.bookingid)) {
    throw new Error('Create-booking response did not contain an integer bookingid.');
  }

  return payload.bookingid;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
