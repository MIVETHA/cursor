import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export type UserRole = 'CUSTOMER' | 'STAFF';

@Injectable({
  providedIn: 'root'
})
export class RoleService {
  private roleSubject = new BehaviorSubject<UserRole | null>(null);
  public role$: Observable<UserRole | null> = this.roleSubject.asObservable();

  /**
   * Set user role
   */
  setRole(role: UserRole): void {
    this.roleSubject.next(role);
  }

  /**
   * Clear user role
   */
  clearRole(): void {
    this.roleSubject.next(null);
  }

  /**
   * Get current role
   */
  getCurrentRole(): UserRole | null {
    return this.roleSubject.value;
  }

  /**
   * Check if user has specific role
   */
  hasRole(role: UserRole): boolean {
    return this.roleSubject.value === role;
  }

  /**
   * Check if user is customer
   */
  isCustomer(): boolean {
    return this.roleSubject.value === 'CUSTOMER';
  }

  /**
   * Check if user is staff
   */
  isStaff(): boolean {
    return this.roleSubject.value === 'STAFF';
  }
}
