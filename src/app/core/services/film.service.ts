import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Film, Actor, Category, Language, FilmFilter, FilmSearchResponse } from '../models/film.model';
import { CreateFilmRequest, UpdateFilmRequest } from '../models/film-management.model';
import { FILM_ENDPOINTS } from '../constants/api.constants';

@Injectable({
  providedIn: 'root'
})
export class FilmService {
  private http = inject(HttpClient);

  /**
   * Get all films with optional filters
   */
  getFilms(filter?: FilmFilter): Observable<FilmSearchResponse> {
    let params = new HttpParams();

    if (filter?.title) {
      params = params.set('title', filter.title);
    }
    if (filter?.actorId) {
      params = params.set('actorId', filter.actorId.toString());
    }
    if (filter?.categoryId) {
      params = params.set('categoryId', filter.categoryId.toString());
    }
    if (filter?.languageId) {
      params = params.set('languageId', filter.languageId.toString());
    }
    if (filter?.rating) {
      params = params.set('rating', filter.rating);
    }
    if (filter?.releaseYear) {
      params = params.set('releaseYear', filter.releaseYear.toString());
    }
    if (filter?.minPrice !== undefined) {
      params = params.set('minPrice', filter.minPrice.toString());
    }
    if (filter?.maxPrice !== undefined) {
      params = params.set('maxPrice', filter.maxPrice.toString());
    }
    if (filter?.page) {
      params = params.set('page', filter.page.toString());
    }
    if (filter?.size) {
      params = params.set('size', filter.size.toString());
    }

    return this.http.get<FilmSearchResponse>(FILM_ENDPOINTS.FILMS, { params });
  }

  /**
   * Get film by ID
   */
  getFilmById(id: number): Observable<Film> {
    return this.http.get<Film>(FILM_ENDPOINTS.FILM_BY_ID(id));
  }

  /**
   * Get all actors (for filter dropdown)
   */
  getActors(): Observable<Actor[]> {
    return this.http.get<Actor[]>(FILM_ENDPOINTS.ACTORS);
  }

  /**
   * Get all categories (for filter dropdown)
   */
  getCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(FILM_ENDPOINTS.CATEGORIES);
  }

  /**
   * Get all languages (for filter dropdown)
   */
  getLanguages(): Observable<Language[]> {
    return this.http.get<Language[]>(FILM_ENDPOINTS.LANGUAGES);
  }

  /**
   * Create a new film (staff only)
   */
  createFilm(request: CreateFilmRequest): Observable<Film> {
    return this.http.post<Film>(FILM_ENDPOINTS.FILMS, request);
  }

  /**
   * Update an existing film (staff only)
   */
  updateFilm(id: number, request: UpdateFilmRequest): Observable<Film> {
    return this.http.put<Film>(FILM_ENDPOINTS.FILM_BY_ID(id), request);
  }

  /**
   * Delete a film (staff only)
   */
  deleteFilm(id: number): Observable<void> {
    return this.http.delete<void>(FILM_ENDPOINTS.FILM_BY_ID(id));
  }
}
