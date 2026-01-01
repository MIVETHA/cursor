import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { AuthService } from '../../../services/auth.service';
import { RoleService } from '../../../services/role.service';
import { CartService } from '../../../services/cart.service';
import { HasRoleDirective } from '../../../directives/has-role.directive';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule, HasRoleDirective],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  private authService = inject(AuthService);
  private roleService = inject(RoleService);
  private cartService = inject(CartService);

  authState$ = this.authService.authState$;
  cartItemCount$ = this.cartService.cartItems$;

  logout(): void {
    this.authService.logout();
  }

  isAuthenticated(): boolean {
    return this.authService.isAuthenticated();
  }
}
