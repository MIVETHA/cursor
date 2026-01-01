import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/home',
    pathMatch: 'full'
  },
  {
    path: 'home',
    loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent)
  },
  // Customer routes
  {
    path: 'films',
    canActivate: [authGuard, roleGuard(['CUSTOMER'])],
    loadChildren: () => import('./features/films/films.routes').then(m => m.FILMS_ROUTES)
  },
  {
    path: 'cart',
    canActivate: [authGuard, roleGuard(['CUSTOMER'])],
    loadComponent: () => import('./features/cart/cart.component').then(m => m.CartComponent)
  },
  {
    path: 'checkout',
    canActivate: [authGuard, roleGuard(['CUSTOMER'])],
    loadComponent: () => import('./features/checkout/checkout.component').then(m => m.CheckoutComponent)
  },
  {
    path: 'rentals',
    canActivate: [authGuard, roleGuard(['CUSTOMER'])],
    loadComponent: () => import('./features/rentals/rentals.component').then(m => m.RentalsComponent)
  },
  {
    path: 'payments',
    canActivate: [authGuard, roleGuard(['CUSTOMER'])],
    loadComponent: () => import('./features/payments/payments.component').then(m => m.PaymentsComponent)
  },
  // Staff routes
  {
    path: 'films/manage',
    canActivate: [authGuard, roleGuard(['STAFF'])],
    loadChildren: () => import('./features/films/manage/manage-films.routes').then(m => m.MANAGE_FILMS_ROUTES)
  },
  {
    path: 'inventory',
    canActivate: [authGuard, roleGuard(['STAFF'])],
    loadComponent: () => import('./features/inventory/inventory.component').then(m => m.InventoryComponent)
  },
  {
    path: 'rentals/manage',
    canActivate: [authGuard, roleGuard(['STAFF'])],
    loadComponent: () => import('./features/rentals/manage/manage-rentals.component').then(m => m.ManageRentalsComponent)
  },
  {
    path: 'payments/manage',
    canActivate: [authGuard, roleGuard(['STAFF'])],
    loadComponent: () => import('./features/payments/manage/manage-payments.component').then(m => m.ManagePaymentsComponent)
  },
  {
    path: '**',
    redirectTo: '/home'
  }
];
