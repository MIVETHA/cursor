export interface CartItem {
  filmId: number;
  title: string;
  rentalRate: number;
  quantity: number; // Always 1 per film
}

export interface Cart {
  items: CartItem[];
  total: number;
}
