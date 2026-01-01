export interface Payment {
  paymentId: number;
  customerId: number;
  staffId: number;
  rentalId: number;
  amount: number;
  paymentDate: string;
  lastUpdate: string;
  rental?: Rental;
  customer?: Customer;
}

export interface Customer {
  customerId: number;
  firstName: string;
  lastName: string;
  email: string;
}

export interface Rental {
  rentalId: number;
  rentalDate: string;
}

export interface CreatePaymentRequest {
  rentalId: number;
  amount: number;
  customerId: number;
}

export interface CreatePaymentResponse {
  paymentId: number;
  amount: number;
  paymentDate: string;
  rentalId: number;
}
