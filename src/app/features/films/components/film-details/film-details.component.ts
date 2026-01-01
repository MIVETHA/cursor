import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';

import { FilmService } from '../../../../core/services/film.service';
import { CartService } from '../../../../core/services/cart.service';
import { Film } from '../../../../core/models/film.model';

@Component({
  selector: 'app-film-details',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './film-details.component.html',
  styleUrl: './film-details.component.css'
})
export class FilmDetailsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private filmService = inject(FilmService);
  private cartService = inject(CartService);

  film: Film | null = null;
  isLoading = false;
  errorMessage = '';

  ngOnInit(): void {
    const filmId = this.route.snapshot.paramMap.get('id');
    if (filmId) {
      this.loadFilm(parseInt(filmId, 10));
    }
  }

  loadFilm(id: number): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.filmService.getFilmById(id).subscribe({
      next: (film) => {
        this.film = film;
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'Error loading film details.';
        this.isLoading = false;
        console.error('Error loading film:', error);
      }
    });
  }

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
