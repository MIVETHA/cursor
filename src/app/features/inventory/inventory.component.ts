import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { InventoryService } from '../../core/services/inventory.service';
import { FilmService } from '../../core/services/film.service';
import { Inventory, Store, CreateInventoryRequest } from '../../core/models/inventory.model';
import { Film } from '../../core/models/film.model';

@Component({
  selector: 'app-inventory',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './inventory.component.html',
  styleUrl: './inventory.component.css'
})
export class InventoryComponent implements OnInit {
  private inventoryService = inject(InventoryService);
  private filmService = inject(FilmService);

  inventory: Inventory[] = [];
  stores: Store[] = [];
  films: Film[] = [];
  
  selectedStoreId: number | null = null;
  selectedFilmId: number | null = null;
  quantity: number = 1;
  
  isLoading: boolean = false;
  isAdding: boolean = false;
  errorMessage: string = '';
  successMessage: string = '';

  ngOnInit(): void {
    this.loadStores();
    this.loadInventory();
  }

  loadStores(): void {
    this.inventoryService.getStores().subscribe({
      next: (stores) => this.stores = stores,
      error: (err) => console.error('Error loading stores:', err)
    });
  }

  loadInventory(): void {
    this.isLoading = true;
    this.errorMessage = '';
    
    if (this.selectedStoreId) {
      this.inventoryService.getInventoryByStore(this.selectedStoreId).subscribe({
        next: (inventory) => {
          this.inventory = inventory;
          this.isLoading = false;
        },
        error: (error: any) => {
          this.errorMessage = error.error?.message || 'Error loading inventory.';
          this.isLoading = false;
          console.error('Error loading inventory:', error);
        }
      });
    } else {
      this.inventoryService.getAllInventory().subscribe({
        next: (inventory) => {
          this.inventory = inventory;
          this.isLoading = false;
        },
        error: (error: any) => {
          this.errorMessage = error.error?.message || 'Error loading inventory.';
          this.isLoading = false;
          console.error('Error loading inventory:', error);
        }
      });
    }
  }

  onStoreChange(): void {
    this.loadInventory();
  }

  addInventory(): void {
    if (!this.selectedFilmId || !this.selectedStoreId || this.quantity < 1) {
      this.errorMessage = 'Please select a film, store, and enter a valid quantity.';
      return;
    }

    this.isAdding = true;
    this.errorMessage = '';
    this.successMessage = '';

    const request: CreateInventoryRequest = {
      filmId: this.selectedFilmId,
      storeId: this.selectedStoreId,
      quantity: this.quantity
    };

    this.inventoryService.createInventory(request).subscribe({
      next: () => {
        this.successMessage = `Successfully added ${this.quantity} copy/copies to inventory.`;
        this.quantity = 1;
        this.selectedFilmId = null;
        this.loadInventory();
        this.isAdding = false;
        
        // Clear success message after 3 seconds
        setTimeout(() => this.successMessage = '', 3000);
      },
      error: (error: any) => {
        this.errorMessage = error.error?.message || 'Error adding inventory. Please try again.';
        this.isAdding = false;
        console.error('Error adding inventory:', error);
      }
    });
  }

  deleteInventory(inventoryId: number, filmTitle: string): void {
    if (!confirm(`Are you sure you want to remove this inventory item for "${filmTitle}"?`)) {
      return;
    }

    this.inventoryService.deleteInventory(inventoryId).subscribe({
      next: () => {
        this.loadInventory();
      },
      error: (error: any) => {
        this.errorMessage = error.error?.message || 'Error deleting inventory item.';
        console.error('Error deleting inventory:', error);
      }
    });
  }

  // Group inventory by film for better display
  getInventoryByFilm(): Map<number, Inventory[]> {
    const grouped = new Map<number, Inventory[]>();
    this.inventory.forEach(item => {
      if (!grouped.has(item.filmId)) {
        grouped.set(item.filmId, []);
      }
      grouped.get(item.filmId)!.push(item);
    });
    return grouped;
  }
}