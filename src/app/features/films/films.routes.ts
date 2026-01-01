import { Routes } from '@angular/router';

export const FILMS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./films.component').then(m => m.FilmsComponent)
  },
  {
    path: ':id',
    loadComponent: () => import('./components/film-details/film-details.component').then(m => m.FilmDetailsComponent)
  }
];
