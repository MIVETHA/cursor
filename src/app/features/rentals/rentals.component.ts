import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { RentalService } from '../../core/services/rental.service';
import { AuthService } from '../../core/services/auth.service';
import { Rental } from '../../core/models/rental.model';

@Component({
  selector: 'app-rentals',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './rentals.component.html',
  styleUrl: './rentals.component.css'
})
export class RentalsComponent implements OnInit {
  private rentalService = inject(RentalService);
  private authService = inject(AuthService);

  rentals: Rental[] = [];
  isLoading: boolean = false;
  errorMessage: string = '';

  ngOnInit(): void {
    this.loadRentals();
  }

  loadRentals(): void {
    const customerId = this.authService.getCurrentUserId();
    if (!customerId) {
      this.errorMessage = 'User not authenticated. Please login again.';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.rentalService.getCustomerRentals(customerId).subscribe({
      next: (rentals) => {
        this.rentals = rentals;
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'Error loading rentals. Please try again.';
        this.isLoading = false;
        console.error('Error loading rentals:', error);
      }
    });
  }

  formatDate(dateString: string): string {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString();
  }

  isReturned(rental: Rental): boolean {
    return !!rental.returnDate;
  }
}