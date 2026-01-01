import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';

import { FilmService } from '../../../../core/services/film.service';
import { Film, Category, Language, Actor } from '../../../../core/models/film.model';
import { CreateFilmRequest, UpdateFilmRequest } from '../../../../core/models/film-management.model';

@Component({
  selector: 'app-film-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './film-form.component.html',
  styleUrl: './film-form.component.css'
})
export class FilmFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private filmService = inject(FilmService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  filmForm!: FormGroup;
  categories: Category[] = [];
  languages: Language[] = [];
  actors: Actor[] = [];
  
  isEditMode: boolean = false;
  filmId?: number;
  isLoading: boolean = false;
  isLoadingFilm: boolean = false;
  errorMessage: string = '';

  ratings = ['G', 'PG', 'PG-13', 'R', 'NC-17'];

  ngOnInit(): void {
    this.initForm();
    this.loadOptions();
    
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.filmId = parseInt(id, 10);
      this.loadFilm(this.filmId);
    }
  }

  private initForm(): void {
    this.filmForm = this.fb.group({
      title: ['', [Validators.required, Validators.maxLength(255)]],
      description: [''],
      releaseYear: ['', [Validators.min(1900), Validators.max(2100)]],
      languageId: ['', Validators.required],
      rentalDuration: ['', [Validators.required, Validators.min(1)]],
      rentalRate: ['', [Validators.required, Validators.min(0)]],
      length: ['', [Validators.min(1)]],
      replacementCost: ['', [Validators.required, Validators.min(0)]],
      rating: [''],
      categoryIds: [[]],
      actorIds: [[]]
    });
  }

  private loadOptions(): void {
    this.filmService.getCategories().subscribe({
      next: (categories) => this.categories = categories,
      error: (err) => console.error('Error loading categories:', err)
    });

    this.filmService.getLanguages().subscribe({
      next: (languages) => this.languages = languages,
      error: (err) => console.error('Error loading languages:', err)
    });

    this.filmService.getActors().subscribe({
      next: (actors) => this.actors = actors,
      error: (err) => console.error('Error loading actors:', err)
    });
  }

  private loadFilm(id: number): void {
    this.isLoadingFilm = true;
    this.filmService.getFilmById(id).subscribe({
      next: (film) => {
        this.filmForm.patchValue({
          title: film.title,
          description: film.description || '',
          releaseYear: film.releaseYear || '',
          languageId: film.languageId,
          rentalDuration: film.rentalDuration,
          rentalRate: film.rentalRate,
          length: film.length || '',
          replacementCost: film.replacementCost,
          rating: film.rating || '',
          categoryIds: film.categories?.map(c => c.categoryId) || [],
          actorIds: film.actors?.map(a => a.actorId) || []
        });
        this.isLoadingFilm = false;
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'Error loading film.';
        this.isLoadingFilm = false;
        console.error('Error loading film:', error);
      }
    });
  }

  onSubmit(): void {
    if (this.filmForm.invalid) {
      this.markFormGroupTouched(this.filmForm);
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    const formValue = this.filmForm.value;

    if (this.isEditMode && this.filmId) {
      const updateRequest: UpdateFilmRequest = {
        title: formValue.title,
        description: formValue.description || undefined,
        releaseYear: formValue.releaseYear ? parseInt(formValue.releaseYear, 10) : undefined,
        languageId: parseInt(formValue.languageId, 10),
        rentalDuration: parseInt(formValue.rentalDuration, 10),
        rentalRate: parseFloat(formValue.rentalRate),
        length: formValue.length ? parseInt(formValue.length, 10) : undefined,
        replacementCost: parseFloat(formValue.replacementCost),
        rating: formValue.rating || undefined,
        categoryIds: formValue.categoryIds || [],
        actorIds: formValue.actorIds || []
      };

      this.filmService.updateFilm(this.filmId, updateRequest).subscribe({
        next: () => {
          this.router.navigate(['/films/manage']);
        },
        error: (error) => {
          this.errorMessage = error.error?.message || 'Error updating film. Please try again.';
          this.isLoading = false;
          console.error('Error updating film:', error);
        }
      });
    } else {
      const createRequest: CreateFilmRequest = {
        title: formValue.title,
        description: formValue.description || undefined,
        releaseYear: formValue.releaseYear ? parseInt(formValue.releaseYear, 10) : undefined,
        languageId: parseInt(formValue.languageId, 10),
        rentalDuration: parseInt(formValue.rentalDuration, 10),
        rentalRate: parseFloat(formValue.rentalRate),
        length: formValue.length ? parseInt(formValue.length, 10) : undefined,
        replacementCost: parseFloat(formValue.replacementCost),
        rating: formValue.rating || undefined,
        categoryIds: formValue.categoryIds || [],
        actorIds: formValue.actorIds || []
      };

      this.filmService.createFilm(createRequest).subscribe({
        next: () => {
          this.router.navigate(['/films/manage']);
        },
        error: (error) => {
          this.errorMessage = error.error?.message || 'Error creating film. Please try again.';
          this.isLoading = false;
          console.error('Error creating film:', error);
        }
      });
    }
  }

  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();
    });
  }

  toggleCategory(categoryId: number): void {
    const categoryIds = this.filmForm.get('categoryIds')?.value || [];
    const index = categoryIds.indexOf(categoryId);
    
    if (index > -1) {
      categoryIds.splice(index, 1);
    } else {
      categoryIds.push(categoryId);
    }
    
    this.filmForm.patchValue({ categoryIds });
  }

  toggleActor(actorId: number): void {
    const actorIds = this.filmForm.get('actorIds')?.value || [];
    const index = actorIds.indexOf(actorId);
    
    if (index > -1) {
      actorIds.splice(index, 1);
    } else {
      actorIds.push(actorId);
    }
    
    this.filmForm.patchValue({ actorIds });
  }

  isCategorySelected(categoryId: number): boolean {
    const categoryIds = this.filmForm.get('categoryIds')?.value || [];
    return categoryIds.includes(categoryId);
  }

  isActorSelected(actorId: number): boolean {
    const actorIds = this.filmForm.get('actorIds')?.value || [];
    return actorIds.includes(actorId);
  }

  cancel(): void {
    this.router.navigate(['/films/manage']);
  }

  get title() { return this.filmForm.get('title'); }
  get languageId() { return this.filmForm.get('languageId'); }
  get rentalDuration() { return this.filmForm.get('rentalDuration'); }
  get rentalRate() { return this.filmForm.get('rentalRate'); }
  get replacementCost() { return this.filmForm.get('replacementCost'); }
}
