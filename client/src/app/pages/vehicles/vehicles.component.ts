import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Subject, debounceTime, distinctUntilChanged } from 'rxjs';
import { VehicleService } from '../../services/vehicle.service';
import { Vehicle } from '../../models';

@Component({
  selector: 'app-vehicles',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <section class="vehicles-page">
      <div class="page-header">
        <span class="section-badge">OUR COLLECTION</span>
        <h1>Vehicle Gallery</h1>
        <p>Browse our curated collection of premium vehicles</p>
      </div>

      <div class="page-content">
        <!-- Search & Filter Bar -->
        <div class="search-filter-bar">
          <div class="search-row">
            <!-- Text Search -->
            <div class="search-input-wrapper">
              <span class="search-icon">🔍</span>
              <input
                type="text"
                id="vehicle-search-input"
                class="search-input"
                placeholder="Search by vehicle name..."
                [(ngModel)]="searchName"
                (ngModel)="searchName"
                (input)="onSearchInput()"
              />
              <button *ngIf="searchName" class="clear-btn" (click)="clearSearch()">✕</button>
            </div>

            <!-- City Dropdown -->
            <div class="select-wrapper">
              <select
                id="city-filter-select"
                class="city-select"
                [(ngModel)]="selectedCity"
                (ngModelChange)="onFilterChange()"
              >
                <option value="">All Cities</option>
                <option *ngFor="let city of cities" [value]="city">{{ city }}</option>
              </select>
              <span class="select-arrow">▾</span>
            </div>
          </div>

          <!-- Category Toggle -->
          <div class="category-toggles">
            <button
              *ngFor="let cat of categories"
              class="category-btn"
              [class.active]="activeCategory === cat.value"
              (click)="filterByCategory(cat.value)"
              [id]="'category-btn-' + cat.value.toLowerCase()"
            >
              <span class="cat-icon">{{ cat.icon }}</span>
              {{ cat.label }}
            </button>
          </div>
        </div>

        <!-- Active Filters Display -->
        <div class="active-filters" *ngIf="searchName || selectedCity || activeCategory !== 'All'">
          <span class="filters-label">Active filters:</span>
          <span class="filter-chip" *ngIf="searchName">
            "{{ searchName }}" <button class="chip-remove" (click)="clearSearch()">✕</button>
          </span>
          <span class="filter-chip" *ngIf="selectedCity">
            📍 {{ selectedCity }} <button class="chip-remove" (click)="clearCity()">✕</button>
          </span>
          <span class="filter-chip" *ngIf="activeCategory !== 'All'">
            {{ getCategoryIcon(activeCategory) }} {{ activeCategory }}
            <button class="chip-remove" (click)="filterByCategory('All')">✕</button>
          </span>
          <button class="clear-all-btn" (click)="clearAllFilters()">Clear All</button>
        </div>

        <!-- Vehicle count -->
        <p class="result-count" *ngIf="vehicles.length > 0">
          Showing {{ vehicles.length }} vehicle{{ vehicles.length !== 1 ? 's' : '' }}
        </p>

        <!-- Vehicle Grid -->
        <div class="vehicle-grid">
          <div *ngFor="let vehicle of vehicles; trackBy: trackByVehicleId" class="vehicle-card"
               [class.unavailable-card]="!vehicle.isAvailable">
            <div class="card-image">
              <img [src]="vehicle.imageUrl" [alt]="vehicle.name" class="card-img" (error)="onImageError($event)">
              <span class="card-badge" [class.luxury]="vehicle.category === 'Luxury'"
                    [class.bike]="vehicle.category === 'Bike'">
                {{ vehicle.category }}
              </span>
              <span class="availability" [class.unavailable]="!vehicle.isAvailable">
                {{ vehicle.isAvailable ? '● Available' : '● Booked' }}
              </span>
            </div>
            <div class="card-body">
              <h3 class="card-title">{{ vehicle.name }}</h3>
              <p class="card-model">{{ vehicle.model }}</p>
              <div class="card-details">
                <div class="detail-row">
                  <span class="detail-label">Daily Rate</span>
                  <span class="detail-value">₹{{ vehicle.dailyRate }}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">City</span>
                  <span class="detail-value city-value">📍 {{ vehicle.city }}</span>
                </div>
                <div class="detail-row address-row">
                  <span class="detail-label">Pickup Location</span>
                  <span class="detail-value text-muted" title="{{ vehicle.pickupAddress }}">{{ vehicle.pickupAddress }}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">Status</span>
                  <span class="detail-value" [class.text-green]="vehicle.isAvailable" [class.text-red]="!vehicle.isAvailable">
                    {{ vehicle.isAvailable ? 'Ready' : 'Booked' }}
                  </span>
                </div>
              </div>
              <a *ngIf="vehicle.isAvailable" [routerLink]="['/booking', vehicle.id]" class="btn-book">
                Book This Vehicle →
              </a>
              <span *ngIf="!vehicle.isAvailable" class="btn-unavailable">
                Currently Unavailable
              </span>
            </div>
          </div>
        </div>

        <div *ngIf="vehicles.length === 0 && !isLoading" class="empty-state">
          <span class="empty-icon">🔍</span>
          <h3>No vehicles found</h3>
          <p>Try adjusting your search or filters</p>
          <button class="reset-btn" (click)="clearAllFilters()">Reset Filters</button>
        </div>

        <div *ngIf="isLoading" class="loading-state">
          <div class="loader"></div>
          <p>Loading vehicles...</p>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .vehicles-page {
      min-height: 100vh;
      background: linear-gradient(180deg, #0a0e1a 0%, #0d1117 100%);
      padding-top: 72px;
    }
    .page-header {
      text-align: center; padding: 4rem 2rem 2rem;
    }
    .section-badge {
      display: inline-block; padding: 5px 16px;
      background: rgba(201,168,76,0.1); border: 1px solid rgba(201,168,76,0.2);
      border-radius: 50px; color: #c9a84c;
      font-size: 0.7rem; font-weight: 600; letter-spacing: 2px;
      margin-bottom: 1rem;
    }
    .page-header h1 {
      font-size: 2.5rem; font-weight: 800; color: #fff; margin-bottom: 0.5rem;
    }
    .page-header p {
      color: rgba(255,255,255,0.45); font-size: 1.05rem;
    }
    .page-content {
      max-width: 1200px; margin: 0 auto; padding: 0 2rem 4rem;
    }

    /* ── Search & Filter Bar ── */
    .search-filter-bar {
      background: rgba(255,255,255,0.03);
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 16px;
      padding: 1.5rem;
      margin-bottom: 1.5rem;
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
    }
    .search-row {
      display: flex; gap: 0.75rem; margin-bottom: 1rem;
    }
    .search-input-wrapper {
      flex: 1;
      position: relative;
      display: flex;
      align-items: center;
    }
    .search-icon {
      position: absolute; left: 14px;
      font-size: 0.95rem; opacity: 0.5;
      pointer-events: none;
    }
    .search-input {
      width: 100%;
      padding: 12px 40px 12px 42px;
      border-radius: 10px;
      border: 1px solid rgba(255,255,255,0.1);
      background: rgba(255,255,255,0.04);
      color: #fff;
      font-size: 0.9rem;
      outline: none;
      transition: all 0.3s ease;
      font-family: inherit;
    }
    .search-input::placeholder {
      color: rgba(255,255,255,0.3);
    }
    .search-input:focus {
      border-color: rgba(201,168,76,0.4);
      background: rgba(255,255,255,0.06);
      box-shadow: 0 0 0 3px rgba(201,168,76,0.08);
    }
    .clear-btn {
      position: absolute; right: 10px;
      background: rgba(255,255,255,0.1);
      border: none; color: rgba(255,255,255,0.5);
      width: 22px; height: 22px;
      border-radius: 50%; cursor: pointer;
      font-size: 0.7rem; display: flex;
      align-items: center; justify-content: center;
      transition: all 0.2s ease;
    }
    .clear-btn:hover {
      background: rgba(255,255,255,0.2);
      color: #fff;
    }

    /* City Dropdown */
    .select-wrapper {
      position: relative;
      min-width: 180px;
    }
    .city-select {
      width: 100%;
      padding: 12px 36px 12px 14px;
      border-radius: 10px;
      border: 1px solid rgba(255,255,255,0.1);
      background: rgba(255,255,255,0.04);
      color: #fff;
      font-size: 0.9rem;
      outline: none;
      cursor: pointer;
      appearance: none;
      -webkit-appearance: none;
      transition: all 0.3s ease;
      font-family: inherit;
    }
    .city-select option {
      background: #1a1f2e;
      color: #fff;
    }
    .city-select:focus {
      border-color: rgba(201,168,76,0.4);
      box-shadow: 0 0 0 3px rgba(201,168,76,0.08);
    }
    .select-arrow {
      position: absolute;
      right: 12px; top: 50%;
      transform: translateY(-50%);
      color: rgba(255,255,255,0.35);
      font-size: 0.85rem;
      pointer-events: none;
    }

    /* Category Toggles */
    .category-toggles {
      display: flex; gap: 0.5rem; flex-wrap: wrap;
    }
    .category-btn {
      padding: 9px 20px; border-radius: 10px;
      border: 1px solid rgba(255,255,255,0.1);
      background: rgba(255,255,255,0.03);
      color: rgba(255,255,255,0.6);
      cursor: pointer; font-size: 0.85rem; font-weight: 500;
      transition: all 0.3s ease;
      display: flex; align-items: center; gap: 6px;
      font-family: inherit;
    }
    .category-btn:hover {
      border-color: rgba(201,168,76,0.3); color: #fff;
    }
    .category-btn.active {
      background: rgba(201,168,76,0.12);
      border-color: rgba(201,168,76,0.4);
      color: #c9a84c;
    }
    .cat-icon { font-size: 0.95rem; }

    /* Active Filters */
    .active-filters {
      display: flex; align-items: center; gap: 0.5rem;
      flex-wrap: wrap; margin-bottom: 1rem;
      padding: 0.75rem 1rem;
      background: rgba(201,168,76,0.04);
      border: 1px solid rgba(201,168,76,0.1);
      border-radius: 10px;
    }
    .filters-label {
      color: rgba(255,255,255,0.4);
      font-size: 0.8rem; font-weight: 500;
    }
    .filter-chip {
      display: inline-flex; align-items: center; gap: 6px;
      padding: 4px 12px; border-radius: 20px;
      background: rgba(201,168,76,0.1);
      border: 1px solid rgba(201,168,76,0.2);
      color: #c9a84c;
      font-size: 0.78rem; font-weight: 500;
    }
    .chip-remove {
      background: none; border: none;
      color: rgba(201,168,76,0.6);
      cursor: pointer; font-size: 0.7rem;
      padding: 0 0 0 2px;
      transition: color 0.2s;
    }
    .chip-remove:hover { color: #c9a84c; }
    .clear-all-btn {
      margin-left: auto;
      background: none; border: none;
      color: rgba(255,255,255,0.35);
      cursor: pointer; font-size: 0.78rem;
      text-decoration: underline;
      transition: color 0.2s;
      font-family: inherit;
    }
    .clear-all-btn:hover { color: #fff; }

    /* Result Count */
    .result-count {
      color: rgba(255,255,255,0.35); font-size: 0.85rem; margin-bottom: 1.5rem;
    }

    /* Vehicle Grid */
    .vehicle-grid {
      display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 1.5rem;
    }
    .vehicle-card {
      background: rgba(255,255,255,0.03);
      border: 1px solid rgba(255,255,255,0.06);
      border-radius: 16px; overflow: hidden;
      transition: all 0.4s ease;
    }
    .vehicle-card:hover {
      transform: translateY(-4px); border-color: rgba(201,168,76,0.2);
      box-shadow: 0 16px 40px rgba(0,0,0,0.3);
    }
    .unavailable-card { opacity: 0.7; }
    .card-image {
      position: relative; height: 200px;
      background: linear-gradient(135deg, #141825 0%, #1d2238 100%);
      overflow: hidden;
    }
    .card-img {
      width: 100%; height: 100%; object-fit: cover;
      transition: transform 0.5s ease;
    }
    .vehicle-card:hover .card-img { transform: scale(1.05); }
    .card-badge {
      position: absolute; top: 12px; left: 12px;
      padding: 4px 12px; border-radius: 6px;
      font-size: 0.7rem; font-weight: 600; letter-spacing: 1px;
      background: rgba(100,130,220,0.15); color: #8aa0e0;
    }
    .card-badge.luxury { background: rgba(201,168,76,0.15); color: #c9a84c; }
    .card-badge.bike { background: rgba(120,200,150,0.15); color: #7cc896; }
    .availability {
      position: absolute; top: 12px; right: 12px;
      padding: 4px 10px; border-radius: 6px;
      font-size: 0.7rem; font-weight: 600;
      background: rgba(76,201,120,0.15); color: #4cc978;
    }
    .availability.unavailable {
      background: rgba(201,76,76,0.15); color: #c94c4c;
    }
    .card-body { padding: 1.2rem 1.5rem 1.5rem; }
    .card-title {
      font-size: 1.15rem; font-weight: 700; color: #fff; margin-bottom: 0.2rem;
    }
    .card-model {
      color: rgba(255,255,255,0.4); font-size: 0.85rem; margin-bottom: 1rem;
    }
    .card-details { margin-bottom: 1.2rem; }
    .detail-row {
      display: flex; justify-content: space-between;
      padding: 6px 0; border-bottom: 1px solid rgba(255,255,255,0.04);
    }
    .detail-label { color: rgba(255,255,255,0.35); font-size: 0.85rem; }
    .detail-value { color: #fff; font-size: 0.85rem; font-weight: 600; }
    .city-value { color: rgba(201,168,76,0.85); }
    .text-green { color: #4cc978 !important; }
    .text-red { color: #c94c4c !important; }
    .btn-book {
      display: block; text-align: center; padding: 12px;
      background: linear-gradient(135deg, #c9a84c 0%, #a88a3a 100%);
      color: #0a0e1a; border-radius: 10px; text-decoration: none;
      font-weight: 600; font-size: 0.9rem;
      transition: all 0.3s ease;
    }
    .btn-book:hover {
      transform: translateY(-1px); box-shadow: 0 6px 20px rgba(201,168,76,0.3);
    }
    .btn-unavailable {
      display: block; text-align: center; padding: 12px;
      background: rgba(255,255,255,0.04); color: rgba(255,255,255,0.3);
      border-radius: 10px; font-size: 0.9rem;
    }

    /* Empty + Loading States */
    .empty-state {
      text-align: center; padding: 4rem 2rem;
    }
    .empty-icon { font-size: 3rem; }
    .empty-state h3 { color: #fff; margin-top: 1rem; }
    .empty-state p { color: rgba(255,255,255,0.4); margin-bottom: 1.5rem; }
    .reset-btn {
      padding: 10px 28px; border-radius: 10px;
      border: 1px solid rgba(201,168,76,0.3);
      background: rgba(201,168,76,0.1);
      color: #c9a84c; cursor: pointer;
      font-size: 0.85rem; font-weight: 500;
      transition: all 0.3s ease;
      font-family: inherit;
    }
    .reset-btn:hover {
      background: rgba(201,168,76,0.2);
      border-color: rgba(201,168,76,0.5);
    }
    .loading-state {
      text-align: center; padding: 4rem 2rem;
    }
    .loading-state p {
      color: rgba(255,255,255,0.4); margin-top: 1rem;
    }
    .loader {
      width: 36px; height: 36px;
      border: 3px solid rgba(255,255,255,0.08);
      border-top-color: #c9a84c;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
      margin: 0 auto;
    }
    @keyframes spin { to { transform: rotate(360deg); } }

    @media (max-width: 768px) {
      .vehicle-grid { grid-template-columns: 1fr; }
      .search-row { flex-direction: column; }
      .select-wrapper { min-width: 100%; }
      .category-toggles { justify-content: center; }
    }
  `]
})
export class VehiclesComponent implements OnInit, OnDestroy {
  vehicles: Vehicle[] = [];
  searchName = '';
  selectedCity = '';
  activeCategory = 'All';
  isLoading = false;

  cities = ['Ahmedabad', 'Surat', 'Mumbai', 'Delhi', 'Bangalore', 'Pune', 'Jaipur'];

  categories = [
    { value: 'All', label: 'All Vehicles', icon: '🚘' },
    { value: 'Car', label: 'Cars', icon: '🚗' },
    { value: 'Bike', label: 'Bikes', icon: '🏍️' },
    { value: 'Luxury', label: 'Luxury', icon: '🏎️' }
  ];

  private searchSubject = new Subject<string>();

  constructor(private vehicleService: VehicleService) {}

  ngOnInit(): void {
    // Debounced search — fires API call 300ms after user stops typing
    this.searchSubject.pipe(
      debounceTime(300),
      distinctUntilChanged()
    ).subscribe(() => {
      this.loadVehicles();
    });

    this.loadVehicles();
  }

  ngOnDestroy(): void {
    this.searchSubject.complete();
  }

  loadVehicles(): void {
    this.isLoading = true;
    const category = this.activeCategory !== 'All' ? this.activeCategory : undefined;
    const name = this.searchName.trim() || undefined;
    const city = this.selectedCity || undefined;

    this.vehicleService.getAll(category, undefined, name, city).subscribe({
      next: (data) => {
        this.vehicles = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Failed to load vehicles', err);
        this.isLoading = false;
      }
    });
  }

  onSearchInput(): void {
    this.searchSubject.next(this.searchName);
  }

  onFilterChange(): void {
    this.loadVehicles();
  }

  filterByCategory(category: string): void {
    this.activeCategory = category;
    this.loadVehicles();
  }

  clearSearch(): void {
    this.searchName = '';
    this.loadVehicles();
  }

  clearCity(): void {
    this.selectedCity = '';
    this.loadVehicles();
  }

  clearAllFilters(): void {
    this.searchName = '';
    this.selectedCity = '';
    this.activeCategory = 'All';
    this.loadVehicles();
  }

  getCategoryIcon(category: string): string {
    const cat = this.categories.find(c => c.value === category);
    return cat ? cat.icon : '';
  }

  trackByVehicleId(index: number, vehicle: Vehicle): number {
    return vehicle.id;
  }

  onImageError(event: Event): void {
    (event.target as HTMLImageElement).src = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200" viewBox="0 0 320 200"><rect fill="%23141825" width="320" height="200"/><text fill="%23555" font-size="48" x="50%" y="50%" text-anchor="middle" dominant-baseline="middle">🚗</text></svg>');
  }
}
