export interface Inventory {
  inventoryId: number;
  filmId: number;
  storeId: number;
  lastUpdate: string;
  film?: InventoryFilm;
  store?: Store;
}

export interface InventoryFilm {
  filmId: number;
  title: string;
  rentalRate: number;
}

export interface Store {
  storeId: number;
  managerStaffId: number;
  addressId: number;
  lastUpdate: string;
}

export interface CreateInventoryRequest {
  filmId: number;
  storeId: number;
  quantity: number; // Number of copies to add
}

export interface InventoryResponse {
  inventoryId: number;
  filmId: number;
  storeId: number;
  message?: string;
}
