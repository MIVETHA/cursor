import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { FilmService } from '../../../core/services/film.service';
import { Film } from '../../../core/models/film.model';
import { FilmFilter, FilmSearchResponse } from '../../../core/models/film.model';

@Component({
  selector: 'app-manage-films',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './manage-films.component.html',
  styleUrl: './manage-films.component.css'
})
export class ManageFilmsComponent implements OnInit {
  private filmService = inject(FilmService);

  films: Film[] = [];
  isLoading: boolean = false;
  errorMessage: string = '';
  
  currentPage = 0;
  totalPages = 0;
  totalElements = 0;
  pageSize = 20;
  searchTerm: string = '';

  ngOnInit(): void {
    this.loadFilms();
  }

  loadFilms(): void {
    this.isLoading = true;
    this.errorMessage = '';

    const filter: FilmFilter = {
      title: this.searchTerm || undefined,
      page: this.currentPage,
      size: this.pageSize
    };

    this.filmService.getFilms(filter).subscribe({
      next: (response: FilmSearchResponse) => {
        this.films = response.content || [];
        this.totalPages = response.totalPages || 0;
        this.totalElements = response.totalElements || 0;
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'Error loading films. Please try again.';
        this.isLoading = false;
        console.error('Error loading films:', error);
      }
    });
  }

  onSearch(): void {
    this.currentPage = 0;
    this.loadFilms();
  }

  onPageChange(page: number): void {
    this.currentPage = page;
    this.loadFilms();
  }

  previousPage(): void {
    if (this.currentPage > 0) {
      this.currentPage--;
      this.loadFilms();
    }
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages - 1) {
      this.currentPage++;
      this.loadFilms();
    }
  }

  deleteFilm(filmId: number, title: string): void {
    if (!confirm(`Are you sure you want to delete "${title}"? This action cannot be undone.`)) {
      return;
    }

    this.filmService.deleteFilm(filmId).subscribe({
      next: () => {
        // Reload films after deletion
        this.loadFilms();
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'Error deleting film. Please try again.';
        console.error('Error deleting film:', error);
      }
    });
  }
}