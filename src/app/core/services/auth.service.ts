import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, tap } from 'rxjs';

import { LoginRequest, LoginResponse, AuthState } from '../models/auth.model';
import { AUTH_ENDPOINTS, STORAGE_KEYS } from '../constants/api.constants';
import { RoleService } from './role.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private roleService = inject(RoleService);

  private authStateSubject = new BehaviorSubject<AuthState>(this.getInitialState());
  public authState$ = this.authStateSubject.asObservable();

  constructor() {
    // Initialize auth state from storage on service creation
    this.loadAuthFromStorage();
  }

  /**
   * Get initial auth state
   */
  private getInitialState(): AuthState {
    return {
      isAuthenticated: false,
      role: null,
      userId: null,
      token: null,
    };
  }

  /**
   * Load authentication state from localStorage
   */
  private loadAuthFromStorage(): void {
    if (typeof window === 'undefined' || !window.localStorage) {
      return; // Skip in SSR environment
    }

    const token = localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
    const role = localStorage.getItem(STORAGE_KEYS.USER_ROLE) as 'CUSTOMER' | 'STAFF' | null;
    const userId = localStorage.getItem(STORAGE_KEYS.USER_ID);

    if (token && role && userId) {
      this.authStateSubject.next({
        isAuthenticated: true,
        role,
        userId: parseInt(userId, 10),
        token,
      });
      this.roleService.setRole(role);
    }
  }

  /**
   * Login user
   */
  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(AUTH_ENDPOINTS.LOGIN, credentials).pipe(
      tap((response) => {
        this.setAuthState(response);
      })
    );
  }

  /**
   * Set authentication state after successful login
   */
  private setAuthState(response: LoginResponse): void {
    // Store in localStorage (only in browser)
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, response.token);
      localStorage.setItem(STORAGE_KEYS.USER_ROLE, response.role);
      localStorage.setItem(STORAGE_KEYS.USER_ID, response.userId.toString());
      localStorage.setItem(STORAGE_KEYS.USER_EMAIL, response.email);
    }

    // Update auth state
    this.authStateSubject.next({
      isAuthenticated: true,
      role: response.role,
      userId: response.userId,
      token: response.token,
    });

    // Update role service
    this.roleService.setRole(response.role);
  }

  /**
   * Logout user
   */
  logout(): void {
    // Clear localStorage (only in browser)
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
      localStorage.removeItem(STORAGE_KEYS.USER_ROLE);
      localStorage.removeItem(STORAGE_KEYS.USER_ID);
      localStorage.removeItem(STORAGE_KEYS.USER_EMAIL);
    }

    // Reset auth state
    this.authStateSubject.next(this.getInitialState());
    this.roleService.clearRole();

    // Navigate to login
    this.router.navigate(['/login']);
  }

  /**
   * Get current auth token
   */
  getToken(): string | null {
    if (typeof window !== 'undefined' && window.localStorage) {
      return this.authStateSubject.value.token || localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
    }
    return this.authStateSubject.value.token;
  }

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    return this.authStateSubject.value.isAuthenticated;
  }

  /**
   * Get current user role
   */
  getCurrentRole(): 'CUSTOMER' | 'STAFF' | null {
    return this.authStateSubject.value.role;
  }

  /**
   * Get current user ID
   */
  getCurrentUserId(): number | null {
    return this.authStateSubject.value.userId;
  }
}
