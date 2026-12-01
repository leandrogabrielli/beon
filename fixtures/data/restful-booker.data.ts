import type { BookingPayload } from '../../helpers/restful-booker.client';

export const bookingCredentials = {
  username: 'admin',
  password: 'password123',
};

export const invalidBookingCredentials = {
  username: 'invalid-user',
  password: 'invalid-password',
};

export const bookingPayload: BookingPayload = {
  firstname: 'Playwright',
  lastname: 'Exercise',
  totalprice: 256,
  depositpaid: true,
  bookingdates: {
    checkin: '2030-01-10',
    checkout: '2030-01-15',
  },
  additionalneeds: 'Breakfast',
};

export const updatedBookingPayload: BookingPayload = {
  ...bookingPayload,
  bookingdates: {
    ...bookingPayload.bookingdates,
    checkout: '2030-01-18',
  },
};
