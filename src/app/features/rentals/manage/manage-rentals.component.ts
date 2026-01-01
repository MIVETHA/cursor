import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RentalService } from '../../../core/services/rental.service';
import { Rental } from '../../../core/models/rental.model';

@Component({
  selector: 'app-manage-rentals',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './manage-rentals.component.html',
  styleUrl: './manage-rentals.component.css'
})
export class ManageRentalsComponent implements OnInit {
  private rentalService = inject(RentalService);

  rentals: Rental[] = [];
  isLoading: boolean = false;
  errorMessage: string = '';

  ngOnInit(): void {
    this.loadRentals();
  }

  loadRentals(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.rentalService.getAllRentals().subscribe({
      next: (rentals) => {
        this.rentals = rentals;
        this.isLoading = false;
      },
      error: (error: any) => {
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