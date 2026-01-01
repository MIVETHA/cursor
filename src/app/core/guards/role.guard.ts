import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { UserRole } from '../services/role.service';

export const roleGuard = (allowedRoles: UserRole[]): CanActivateFn => {
  return (route, state) => {
    const authService = inject(AuthService);
    const router = inject(Router);

    if (!authService.isAuthenticated()) {
      router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
      return false;
    }

    const currentRole = authService.getCurrentRole();
    if (currentRole && allowedRoles.includes(currentRole)) {
      return true;
    }

    // Redirect to appropriate home based on role
    if (currentRole === 'CUSTOMER') {
      router.navigate(['/films']);
    } else if (currentRole === 'STAFF') {
      router.navigate(['/films/manage']);
    } else {
      router.navigate(['/login']);
    }

    return false;
  };
};
