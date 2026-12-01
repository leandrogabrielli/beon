import { test, expect } from '../../fixtures/api.fixture';
import {
  bookingCredentials,
  bookingPayload,
  updatedBookingPayload,
} from '../../fixtures/data/restful-booker.data';
import { readBookingId, readToken } from '../../helpers/api-response';

test.describe('Restful-Booker booking lifecycle', () => {
  test('creates, reads, updates and deletes a booking', async ({ booker }) => {
    const authResponse = await booker.authenticate(bookingCredentials);
    expect(authResponse.status()).toBe(200);
    const token = readToken(await authResponse.json());

    const createResponse = await booker.createBooking(bookingPayload);
    expect(createResponse.status()).toBe(200);
    const bookingId = readBookingId(await createResponse.json());

    const readResponse = await booker.getBooking(bookingId);
    expect(readResponse.status()).toBe(200);
    expect(await readResponse.json()).toEqual(bookingPayload);

    const updateResponse = await booker.updateBooking(bookingId, updatedBookingPayload, token);
    expect(updateResponse.status()).toBe(200);
    expect(await updateResponse.json()).toEqual(updatedBookingPayload);

    const deleteResponse = await booker.deleteBooking(bookingId, token);
    expect(deleteResponse.status()).toBe(201);
    expect((await booker.getBooking(bookingId)).status()).toBe(404);
  });

  test('rejects protected updates without a token', async ({ booker }) => {
    const response = await booker.updateBooking(1, bookingPayload);

    expect(response.status()).toBe(403);
  });

  test('rejects protected deletes without a token', async ({ booker }) => {
    const response = await booker.deleteBooking(1);

    expect(response.status()).toBe(403);
  });

  test('returns not found for an unknown booking id', async ({ booker }) => {
    const response = await booker.getBooking(999999999);

    expect(response.status()).toBe(404);
  });
});
