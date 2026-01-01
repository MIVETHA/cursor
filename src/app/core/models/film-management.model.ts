export interface CreateFilmRequest {
  title: string;
  description?: string;
  releaseYear?: number;
  languageId: number;
  rentalDuration: number;
  rentalRate: number;
  length?: number;
  replacementCost: number;
  rating?: string;
  categoryIds: number[]; // Array of category IDs
  actorIds?: number[]; // Optional array of actor IDs
}

export interface UpdateFilmRequest {
  title?: string;
  description?: string;
  releaseYear?: number;
  languageId?: number;
  rentalDuration?: number;
  rentalRate?: number;
  length?: number;
  replacementCost?: number;
  rating?: string;
  categoryIds?: number[];
  actorIds?: number[];
}
