import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Inventory, CreateInventoryRequest, InventoryResponse, Store } from '../models/inventory.model';
import { INVENTORY_ENDPOINTS, STORE_ENDPOINTS } from '../constants/api.constants';

@Injectable({
  providedIn: 'root'
})
export class InventoryService {
  private http = inject(HttpClient);

  /**
   * Get all inventory items
   */
  getAllInventory(): Observable<Inventory[]> {
    return this.http.get<Inventory[]>(INVENTORY_ENDPOINTS.INVENTORY);
  }

  /**
   * Get inventory by store ID
   */
  getInventoryByStore(storeId: number): Observable<Inventory[]> {
    return this.http.get<Inventory[]>(INVENTORY_ENDPOINTS.INVENTORY_BY_STORE(storeId));
  }

  /**
   * Get inventory by film ID
   */
  getInventoryByFilm(filmId: number): Observable<Inventory[]> {
    return this.http.get<Inventory[]>(INVENTORY_ENDPOINTS.INVENTORY_BY_FILM(filmId));
  }

  /**
   * Get inventory by ID
   */
  getInventoryById(id: number): Observable<Inventory> {
    return this.http.get<Inventory>(INVENTORY_ENDPOINTS.INVENTORY_BY_ID(id));
  }

  /**
   * Create inventory (add copies)
   */
  createInventory(request: CreateInventoryRequest): Observable<InventoryResponse> {
    return this.http.post<InventoryResponse>(INVENTORY_ENDPOINTS.CREATE_INVENTORY, request);
  }

  /**
   * Delete inventory item
   */
  deleteInventory(id: number): Observable<void> {
    return this.http.delete<void>(INVENTORY_ENDPOINTS.DELETE_INVENTORY(id));
  }

  /**
   * Get all stores
   */
  getStores(): Observable<Store[]> {
    return this.http.get<Store[]>(STORE_ENDPOINTS.STORES);
  }
}
