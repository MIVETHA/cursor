export interface Rental {
  rentalId: number;
  rentalDate: string;
  inventoryId: number;
  customerId: number;
  returnDate?: string;
  staffId: number;
  lastUpdate: string;
  inventory?: Inventory;
  customer?: Customer;
  film?: RentalFilm;
}

export interface Inventory {
  inventoryId: number;
  filmId: number;
  storeId: number;
  lastUpdate: string;
  film?: RentalFilm;
}

export interface RentalFilm {
  filmId: number;
  title: string;
  rentalRate: number;
}

export interface Customer {
  customerId: number;
  firstName: string;
  lastName: string;
  email: string;
}

export interface CreateRentalRequest {
  filmId: number;
  customerId: number;
  storeId?: number; // Optional, backend may use default store
}

export interface CreateRentalResponse {
  rentalId: number;
  inventoryId: number;
  rentalDate: string;
  filmId: number;
  message?: string;
}
