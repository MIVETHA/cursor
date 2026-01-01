import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { Film } from '../../../../core/models/film.model';
import { CartService } from '../../../../core/services/cart.service';

@Component({
  selector: 'app-film-card',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './film-card.component.html',
  styleUrl: './film-card.component.css'
})
export class FilmCardComponent {
  @Input() film!: Film;
  
  private cartService = inject(CartService);

  addToCart(): void {
    if (this.film) {
      this.cartService.addToCart(
        this.film.filmId,
        this.film.title,
        this.film.rentalRate
      );
    }
  }

  isInCart(): boolean {
    return this.film ? this.cartService.isInCart(this.film.filmId) : false;
  }
}
