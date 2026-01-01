import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PaymentService } from '../../../core/services/payment.service';
import { Payment } from '../../../core/models/payment.model';

@Component({
  selector: 'app-manage-payments',
  standalone: true,
  imports: [CommonModule],
   templateUrl: './manage-payments.component.html',
  styleUrl: './manage-payments.component.css'
})
export class ManagePaymentsComponent implements OnInit {
  private paymentService = inject(PaymentService);

  payments: Payment[] = [];
  isLoading: boolean = false;
  errorMessage: string = '';
  totalRevenue: number = 0;

  ngOnInit(): void {
    this.loadPayments();
  }

  loadPayments(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.paymentService.getAllPayments().subscribe({
      next: (payments) => {
        this.payments = payments;
        this.totalRevenue = payments.reduce((sum, payment) => sum + payment.amount, 0);
        this.isLoading = false;
      },
      error: (error: any) => {
        this.errorMessage = error.error?.message || 'Error loading payments. Please try again.';
        this.isLoading = false;
        console.error('Error loading payments:', error);
      }
    });
  }

  formatDate(dateString: string): string {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString();
  }
}