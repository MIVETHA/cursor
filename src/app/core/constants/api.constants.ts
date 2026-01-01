import { environment } from '../../../environments/environment';

// Base API URL - configured via environment
export const API_BASE_URL = environment.apiUrl;

// Auth endpoints
export const AUTH_ENDPOINTS = {
  LOGIN: `${API_BASE_URL}/auth/login`,
  LOGOUT: `${API_BASE_URL}/auth/logout`,
};

// Film endpoints
export const FILM_ENDPOINTS = {
  FILMS: `${API_BASE_URL}/films`,
  FILM_BY_ID: (id: number) => `${API_BASE_URL}/films/${id}`,
  ACTORS: `${API_BASE_URL}/actors`,
  CATEGORIES: `${API_BASE_URL}/categories`,
  LANGUAGES: `${API_BASE_URL}/languages`,
};

// Rental endpoints
export const RENTAL_ENDPOINTS = {
  RENTALS: `${API_BASE_URL}/rentals`,
  CREATE_RENTAL: `${API_BASE_URL}/rentals`,
  RENTAL_BY_ID: (id: number) => `${API_BASE_URL}/rentals/${id}`,
  CUSTOMER_RENTALS: (customerId: number) => `${API_BASE_URL}/rentals/customer/${customerId}`,
};

// Payment endpoints
export const PAYMENT_ENDPOINTS = {
  PAYMENTS: `${API_BASE_URL}/payments`,
  CREATE_PAYMENT: `${API_BASE_URL}/payments`,
  PAYMENT_BY_ID: (id: number) => `${API_BASE_URL}/payments/${id}`,
  CUSTOMER_PAYMENTS: (customerId: number) => `${API_BASE_URL}/payments/customer/${customerId}`,
};

// Inventory endpoints
export const INVENTORY_ENDPOINTS = {
  INVENTORY: `${API_BASE_URL}/inventory`,
  INVENTORY_BY_ID: (id: number) => `${API_BASE_URL}/inventory/${id}`,
  INVENTORY_BY_STORE: (storeId: number) => `${API_BASE_URL}/inventory/store/${storeId}`,
  INVENTORY_BY_FILM: (filmId: number) => `${API_BASE_URL}/inventory/film/${filmId}`,
  CREATE_INVENTORY: `${API_BASE_URL}/inventory`,
  DELETE_INVENTORY: (id: number) => `${API_BASE_URL}/inventory/${id}`,
};

// Store endpoints
export const STORE_ENDPOINTS = {
  STORES: `${API_BASE_URL}/stores`,
  STORE_BY_ID: (id: number) => `${API_BASE_URL}/stores/${id}`,
};

// Storage keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  USER_ROLE: 'user_role',
  USER_ID: 'user_id',
  USER_EMAIL: 'user_email',
  CART: 'cart_items',
};
