import { Routes } from '@angular/router';

export const MANAGE_FILMS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./manage-films.component').then(m => m.ManageFilmsComponent)
  },
  {
    path: 'add',
    loadComponent: () => import('./film-form/film-form.component').then(m => m.FilmFormComponent)
  },
  {
    path: 'edit/:id',
    loadComponent: () => import('./film-form/film-form.component').then(m => m.FilmFormComponent)
  }
];
