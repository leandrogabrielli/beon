import type { APIRequestContext, APIResponse } from '@playwright/test';

export interface BookingCredentials {
  username: string;
  password: string;
}

export interface BookingDates {
  checkin: string;
  checkout: string;
}

export interface BookingPayload {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: BookingDates;
  additionalneeds: string;
}

export class RestfulBookerClient {
  private readonly baseUrl: string;

  constructor(
    private readonly request: APIRequestContext,
    baseUrl = process.env.RESTFUL_BOOKER_BASE_URL ?? 'https://restful-booker.herokuapp.com',
  ) {
    this.baseUrl = baseUrl.replace(/\/$/, '');
  }

  authenticate(credentials: BookingCredentials): Promise<APIResponse> {
    return this.request.post(`${this.baseUrl}/auth`, { data: credentials });
  }

  createBooking(booking: BookingPayload): Promise<APIResponse> {
    return this.request.post(`${this.baseUrl}/booking`, { data: booking });
  }

  getBooking(bookingId: number): Promise<APIResponse> {
    return this.request.get(`${this.baseUrl}/booking/${bookingId}`);
  }

  updateBooking(bookingId: number, booking: BookingPayload, token?: string): Promise<APIResponse> {
    return this.request.put(`${this.baseUrl}/booking/${bookingId}`, {
      data: booking,
      headers: token ? { Cookie: `token=${token}` } : undefined,
    });
  }

  deleteBooking(bookingId: number, token?: string): Promise<APIResponse> {
    return this.request.delete(`${this.baseUrl}/booking/${bookingId}`, {
      headers: token ? { Cookie: `token=${token}` } : undefined,
    });
  }
}
