import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Payment, CreatePaymentRequest, CreatePaymentResponse } from '../models/payment.model';
import { PAYMENT_ENDPOINTS } from '../constants/api.constants';

@Injectable({
  providedIn: 'root'
})
export class PaymentService {
  private http = inject(HttpClient);

  /**
   * Create a payment for a rental
   */
  createPayment(request: CreatePaymentRequest): Observable<CreatePaymentResponse> {
    return this.http.post<CreatePaymentResponse>(PAYMENT_ENDPOINTS.CREATE_PAYMENT, request);
  }

  /**
   * Get payments for current customer
   */
  getCustomerPayments(customerId: number): Observable<Payment[]> {
    return this.http.get<Payment[]>(PAYMENT_ENDPOINTS.CUSTOMER_PAYMENTS(customerId));
  }

  /**
   * Get payment by ID
   */
  getPaymentById(paymentId: number): Observable<Payment> {
    return this.http.get<Payment>(PAYMENT_ENDPOINTS.PAYMENT_BY_ID(paymentId));
  }

  /**
   * Get all payments (for staff)
   */
  getAllPayments(): Observable<Payment[]> {
    return this.http.get<Payment[]>(PAYMENT_ENDPOINTS.PAYMENTS);
  }
}
