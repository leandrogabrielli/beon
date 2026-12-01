import { test, expect } from '../../fixtures/api.fixture';
import { bookingCredentials, invalidBookingCredentials } from '../../fixtures/data/restful-booker.data';
import { readToken } from '../../helpers/api-response';

test.describe('Restful-Booker authentication', () => {
  test('returns an auth token for valid credentials', async ({ booker }) => {
    const response = await booker.authenticate(bookingCredentials);

    expect(response.status()).toBe(200);
    expect(readToken(await response.json())).toBeTruthy();
  });

  test('rejects invalid credentials without returning a token', async ({ booker }) => {
    const response = await booker.authenticate(invalidBookingCredentials);
    const body: unknown = await response.json();

    expect(response.status()).toBe(200);
    expect(body).toMatchObject({ reason: 'Bad credentials' });
    expect(() => readToken(body)).toThrow('Authentication response did not contain a token.');
  });
});
