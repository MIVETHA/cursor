import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Rental, CreateRentalRequest, CreateRentalResponse } from '../models/rental.model';
import { RENTAL_ENDPOINTS } from '../constants/api.constants';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class RentalService {
  private http = inject(HttpClient);
  private authService = inject(AuthService);

  /**
   * Create a rental for a film
   * Backend will resolve available inventory and create rental with inventory_id
   */
  createRental(request: CreateRentalRequest): Observable<CreateRentalResponse> {
    return this.http.post<CreateRentalResponse>(RENTAL_ENDPOINTS.CREATE_RENTAL, request);
  }

  /**
   * Get rentals for current customer
   */
  getCustomerRentals(customerId: number): Observable<Rental[]> {
    return this.http.get<Rental[]>(RENTAL_ENDPOINTS.CUSTOMER_RENTALS(customerId));
  }

  /**
   * Get rental by ID
   */
  getRentalById(rentalId: number): Observable<Rental> {
    return this.http.get<Rental>(RENTAL_ENDPOINTS.RENTAL_BY_ID(rentalId));
  }

  /**
   * Get all rentals (for staff)
   */
  getAllRentals(): Observable<Rental[]> {
    return this.http.get<Rental[]>(RENTAL_ENDPOINTS.RENTALS);
  }
}
