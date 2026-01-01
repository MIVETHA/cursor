import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

import { CartItem, Cart } from '../models/cart.model';
import { STORAGE_KEYS } from '../constants/api.constants';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItemsSubject = new BehaviorSubject<CartItem[]>(this.loadCartFromStorage());
  public cartItems$: Observable<CartItem[]> = this.cartItemsSubject.asObservable();

  /**
   * Load cart from localStorage
   */
  private loadCartFromStorage(): CartItem[] {
    if (typeof window === 'undefined' || !window.localStorage) {
      return []; // Skip in SSR environment
    }

    const stored = localStorage.getItem(STORAGE_KEYS.CART);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return [];
      }
    }
    return [];
  }

  /**
   * Save cart to localStorage
   */
  private saveCartToStorage(items: CartItem[]): void {
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(items));
    }
  }

  /**
   * Add film to cart (quantity is always 1 per film)
   */
  addToCart(filmId: number, title: string, rentalRate: number): void {
    const currentItems = this.cartItemsSubject.value;
    
    // Check if film already exists in cart
    const existingIndex = currentItems.findIndex(item => item.filmId === filmId);
    
    if (existingIndex >= 0) {
      // Film already in cart, don't add duplicate (quantity is always 1)
      return;
    }

    const newItem: CartItem = {
      filmId,
      title,
      rentalRate,
      quantity: 1
    };

    const updatedItems = [...currentItems, newItem];
    this.cartItemsSubject.next(updatedItems);
    this.saveCartToStorage(updatedItems);
  }

  /**
   * Remove film from cart
   */
  removeFromCart(filmId: number): void {
    const currentItems = this.cartItemsSubject.value;
    const updatedItems = currentItems.filter(item => item.filmId !== filmId);
    this.cartItemsSubject.next(updatedItems);
    this.saveCartToStorage(updatedItems);
  }

  /**
   * Clear cart
   */
  clearCart(): void {
    this.cartItemsSubject.next([]);
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.removeItem(STORAGE_KEYS.CART);
    }
  }

  /**
   * Get current cart items
   */
  getCartItems(): CartItem[] {
    return this.cartItemsSubject.value;
  }

  /**
   * Get cart summary
   */
  getCart(): Cart {
    const items = this.cartItemsSubject.value;
    const total = items.reduce((sum, item) => sum + item.rentalRate, 0);
    
    return {
      items,
      total
    };
  }

  /**
   * Check if film is in cart
   */
  isInCart(filmId: number): boolean {
    return this.cartItemsSubject.value.some(item => item.filmId === filmId);
  }

  /**
   * Get cart item count
   */
  getItemCount(): number {
    return this.cartItemsSubject.value.length;
  }
}
