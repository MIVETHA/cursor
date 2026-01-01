export interface Film {
  filmId: number;
  title: string;
  description?: string;
  releaseYear?: number;
  languageId: number;
  rentalDuration: number;
  rentalRate: number;
  length?: number;
  replacementCost: number;
  rating?: string;
  lastUpdate: string;
  specialFeatures?: string;
  language?: Language;
  categories?: Category[];
  actors?: Actor[];
  availableInventory?: number; // Derived from Inventory count
}

export interface Actor {
  actorId: number;
  firstName: string;
  lastName: string;
  lastUpdate: string;
}

export interface Category {
  categoryId: number;
  name: string;
  lastUpdate: string;
}

export interface Language {
  languageId: number;
  name: string;
  lastUpdate: string;
}

export interface FilmFilter {
  title?: string;
  actorId?: number;
  categoryId?: number;
  languageId?: number;
  rating?: string;
  releaseYear?: number;
  minPrice?: number;
  maxPrice?: number;
  page?: number;
  size?: number;
}

export interface FilmSearchResponse {
  content: Film[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}
