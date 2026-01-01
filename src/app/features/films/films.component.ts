import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

import { FilmService } from '../../core/services/film.service';
import { Film, Actor, Category, Language, FilmFilter } from '../../core/models/film.model';
import { FilmCardComponent } from './components/film-card/film-card.component';

@Component({
  selector: 'app-films',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FilmCardComponent],
  templateUrl: './films.component.html',
  styleUrl: './films.component.css'
})
export class FilmsComponent implements OnInit {
  private filmService = inject(FilmService);
  private fb = inject(FormBuilder);

  filterForm!: FormGroup;
  films: Film[] = [];
  actors: Actor[] = [];
  categories: Category[] = [];
  languages: Language[] = [];
  
  isLoading = false;
  errorMessage = '';
  
  currentPage = 0;
  totalPages = 0;
  totalElements = 0;
  pageSize = 12;

  ratings = ['G', 'PG', 'PG-13', 'R', 'NC-17'];

  ngOnInit(): void {
    this.initFilterForm();
    this.loadFilterOptions();
    this.loadFilms();

    // Listen to title changes with debounce
    this.filterForm.get('title')?.valueChanges
      .pipe(debounceTime(500), distinctUntilChanged())
      .subscribe(() => {
        this.currentPage = 0;
        this.loadFilms();
      });

    // Listen to other filter changes
    ['actorId', 'categoryId', 'languageId', 'rating', 'releaseYear', 'minPrice', 'maxPrice'].forEach(controlName => {
      this.filterForm.get(controlName)?.valueChanges
        .pipe(debounceTime(300), distinctUntilChanged())
        .subscribe(() => {
          this.currentPage = 0;
          this.loadFilms();
        });
    });
  }

  private initFilterForm(): void {
    this.filterForm = this.fb.group({
      title: [''],
      actorId: [''],
      categoryId: [''],
      languageId: [''],
      rating: [''],
      releaseYear: [''],
      minPrice: [''],
      maxPrice: ['']
    });
  }

  private loadFilterOptions(): void {
    this.filmService.getActors().subscribe({
      next: (actors) => this.actors = actors,
      error: (err) => console.error('Error loading actors:', err)
    });

    this.filmService.getCategories().subscribe({
      next: (categories) => this.categories = categories,
      error: (err) => console.error('Error loading categories:', err)
    });

    this.filmService.getLanguages().subscribe({
      next: (languages) => this.languages = languages,
      error: (err) => console.error('Error loading languages:', err)
    });
  }

  loadFilms(): void {
    this.isLoading = true;
    this.errorMessage = '';

    const formValue = this.filterForm.value;
    const filter: FilmFilter = {
      title: formValue.title || undefined,
      actorId: formValue.actorId ? parseInt(formValue.actorId, 10) : undefined,
      categoryId: formValue.categoryId ? parseInt(formValue.categoryId, 10) : undefined,
      languageId: formValue.languageId ? parseInt(formValue.languageId, 10) : undefined,
      rating: formValue.rating || undefined,
      releaseYear: formValue.releaseYear ? parseInt(formValue.releaseYear, 10) : undefined,
      minPrice: formValue.minPrice ? parseFloat(formValue.minPrice) : undefined,
      maxPrice: formValue.maxPrice ? parseFloat(formValue.maxPrice) : undefined,
      page: this.currentPage,
      size: this.pageSize
    };

    this.filmService.getFilms(filter).subscribe({
      next: (response) => {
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

  clearFilters(): void {
    this.filterForm.reset();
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
}