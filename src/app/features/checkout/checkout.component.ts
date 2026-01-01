import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

import { CartService } from '../../core/services/cart.service';
import { RentalService } from '../../core/services/rental.service';
import { PaymentService } from '../../core/services/payment.service';
import { AuthService } from '../../core/services/auth.service';
import { CartItem } from '../../core/models/cart.model';
import { CreateRentalRequest, CreateRentalResponse } from '../../core/models/rental.model';
import { CreatePaymentRequest } from '../../core/models/payment.model';

interface CheckoutItem {
  filmId: number;
  title: string;
  rentalRate: number;
  status: 'pending' | 'success' | 'error';
  error?: string;
  rentalId?: number;
}

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.css'
})
export class CheckoutComponent implements OnInit {
  private cartService = inject(CartService);
  private rentalService = inject(RentalService);
  private paymentService = inject(PaymentService);
  private authService = inject(AuthService);
  private router = inject(Router);

  cartItems: CartItem[] = [];
  checkoutItems: CheckoutItem[] = [];
  totalAmount: number = 0;
  isLoading: boolean = false;
  isProcessing: boolean = false;
  isComplete: boolean = false;
  errorMessage: string = '';

  ngOnInit(): void {
    const cart = this.cartService.getCart();
    if (cart.items.length === 0) {
      this.router.navigate(['/cart']);
      return;
    }

    this.cartItems = cart.items;
    this.totalAmount = cart.total;
    
    // Initialize checkout items
    this.checkoutItems = this.cartItems.map(item => ({
      filmId: item.filmId,
      title: item.title,
      rentalRate: item.rentalRate,
      status: 'pending' as const
    }));
  }

  processCheckout(): void {
    const customerId = this.authService.getCurrentUserId();
    if (!customerId) {
      this.errorMessage = 'User not authenticated. Please login again.';
      return;
    }

    this.isProcessing = true;
    this.errorMessage = '';
    let processedCount = 0;
    const totalItems = this.checkoutItems.length;
    const createdRentals: Array<{ rentalId: number; filmId: number; rentalRate: number }> = [];

    // Process each film in cart
    this.checkoutItems.forEach((item, index) => {
      const rentalRequest: CreateRentalRequest = {
        filmId: item.filmId,
        customerId: customerId
      };

      this.rentalService.createRental(rentalRequest).subscribe({
        next: (response: CreateRentalResponse) => {
          item.status = 'success';
          item.rentalId = response.rentalId;
          createdRentals.push({
            rentalId: response.rentalId,
            filmId: item.filmId,
            rentalRate: item.rentalRate
          });
          processedCount++;

          // When all rentals are created, create payments
          if (processedCount === totalItems) {
            this.createPayments(createdRentals, customerId);
          }
        },
        error: (error) => {
          item.status = 'error';
          item.error = error.error?.message || 'Failed to create rental';
          processedCount++;

          // Continue processing other items even if one fails
          if (processedCount === totalItems) {
            this.isProcessing = false;
            const successCount = this.checkoutItems.filter(i => i.status === 'success').length;
            
            if (successCount > 0) {
              // Some rentals succeeded, create payments for successful ones
              this.createPayments(createdRentals, customerId);
            } else {
              this.errorMessage = 'Failed to create rentals. Please try again.';
            }
          }
        }
      });
    });
  }

  private createPayments(rentals: Array<{ rentalId: number; filmId: number; rentalRate: number }>, customerId: number): void {
    let paymentCount = 0;
    const totalPayments = rentals.length;

    if (totalPayments === 0) {
      this.finishCheckout();
      return;
    }

    rentals.forEach(rental => {
      const paymentRequest: CreatePaymentRequest = {
        rentalId: rental.rentalId,
        amount: rental.rentalRate,
        customerId: customerId
      };

      this.paymentService.createPayment(paymentRequest).subscribe({
        next: () => {
          paymentCount++;
          if (paymentCount === totalPayments) {
            this.finishCheckout();
          }
        },
        error: (error) => {
          console.error('Error creating payment:', error);
          paymentCount++;
          // Continue even if payment fails (rental is still created)
          if (paymentCount === totalPayments) {
            this.finishCheckout();
          }
        }
      });
    });
  }

  private finishCheckout(): void {
    this.isProcessing = false;
    this.isComplete = true;
    
    // Clear cart after successful checkout
    const successCount = this.checkoutItems.filter(i => i.status === 'success').length;
    if (successCount > 0) {
      this.cartService.clearCart();
    }
  }

  goToRentals(): void {
    this.router.navigate(['/rentals']);
  }

  goToFilms(): void {
    this.router.navigate(['/films']);
  }
}
