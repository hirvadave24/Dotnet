import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { VehicleService } from '../../services/vehicle.service';
import { Vehicle } from '../../models';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <!-- Hero Section -->
    <section class="hero">
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <span class="hero-badge">PREMIUM RENTALS</span>
        <h1 class="hero-title">Drive the <span class="gold">Extraordinary</span></h1>
        <p class="hero-subtitle">Experience luxury on your own terms. From sleek sedans to exotic supercars, find your perfect ride.</p>
        <div class="hero-actions">
          <a routerLink="/vehicles" class="btn btn-primary">Explore Vehicles</a>
          <a routerLink="/vehicles" class="btn btn-outline">Book Now</a>
        </div>
        <div class="hero-stats">
          <div class="stat">
            <span class="stat-number">50+</span>
            <span class="stat-label">Premium Vehicles</span>
          </div>
          <div class="stat">
            <span class="stat-number">10K+</span>
            <span class="stat-label">Happy Customers</span>
          </div>
          <div class="stat">
            <span class="stat-number">24/7</span>
            <span class="stat-label">Concierge Service</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Vehicles -->
    <section class="featured">
      <div class="section-container">
        <span class="section-badge">OUR FLEET</span>
        <h2 class="section-title">Featured Vehicles</h2>
        <p class="section-subtitle">Handpicked selection of our most popular rides</p>

        <div class="vehicle-grid">
          <div *ngFor="let vehicle of featuredVehicles" class="vehicle-card">
            <div class="card-image">
              <img [src]="vehicle.imageUrl" [alt]="vehicle.name" class="card-img" (error)="onImageError($event)">
              <span class="card-badge" [class.luxury]="vehicle.category === 'Luxury'"
                    [class.bike]="vehicle.category === 'Bike'">
                {{ vehicle.category }}
              </span>
              <span class="availability" [class.unavailable]="!vehicle.isAvailable">
                {{ vehicle.isAvailable ? 'Available' : 'Booked' }}
              </span>
            </div>
            <div class="card-body">
              <h3 class="card-title">{{ vehicle.name }}</h3>
              <p class="card-model">{{ vehicle.model }}</p>
              <p class="card-model">📍 {{ vehicle.city }}</p>
              <div class="card-footer">
                <div class="card-price">
                  <span class="price-amount">₹{{ vehicle.dailyRate }}</span>
                  <span class="price-period">/day</span>
                </div>
                <a *ngIf="vehicle.isAvailable" [routerLink]="['/booking', vehicle.id]" class="btn btn-sm">Book Now</a>
                <span *ngIf="!vehicle.isAvailable" class="booked-label">Currently Booked</span>
              </div>
            </div>
          </div>
        </div>

        <div class="section-cta">
          <a routerLink="/vehicles" class="btn btn-primary">View All Vehicles →</a>
        </div>
      </div>
    </section>

    <!-- Why Choose Us -->
    <section class="why-us">
      <div class="section-container">
        <span class="section-badge">WHY LUXEDRIVE</span>
        <h2 class="section-title">The LuxeDrive Difference</h2>
        <div class="features-grid">
          <div class="feature-card">
            <div class="feature-icon">🔑</div>
            <h3>Keyless Pickup</h3>
            <p>Skip the counter. Unlock your car with our app for a seamless start to your journey.</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">🛡️</div>
            <h3>Full Insurance</h3>
            <p>Drive with peace of mind. Every rental includes comprehensive coverage at no extra cost.</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">💎</div>
            <h3>Curated Fleet</h3>
            <p>Every vehicle is meticulously maintained and detailed to the highest standard of luxury.</p>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    /* Hero Section */
    .hero {
      position: relative; min-height: 100vh;
      display: flex; align-items: center; justify-content: center;
      background: linear-gradient(135deg, #0a0e1a 0%, #1a1f35 50%, #0d1117 100%);
      overflow: hidden;
      padding-top: 72px; /* same as navbar height */
      box-sizing: border-box;
    }
    .hero::before {
      content: ''; position: absolute; top: -50%; right: -30%;
      width: 800px; height: 800px;
      background: radial-gradient(circle, rgba(201,168,76,0.08) 0%, transparent 70%);
      border-radius: 50%;
    }
    .hero::after {
      content: ''; position: absolute; bottom: -40%; left: -20%;
      width: 600px; height: 600px;
      background: radial-gradient(circle, rgba(100,130,220,0.06) 0%, transparent 70%);
      border-radius: 50%;
    }
    .hero-overlay {
      position: absolute; inset: 0;
      background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="g" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="0.5" fill="rgba(255,255,255,0.03)"/></pattern></defs><rect fill="url(%23g)" width="100" height="100"/></svg>');
    }
    .hero-content {
      position: relative; z-index: 2; text-align: center;
      max-width: 800px; padding: 0 2rem;
    }
    .hero-badge {
      display: inline-block; padding: 6px 20px;
      background: rgba(201,168,76,0.12); border: 1px solid rgba(201,168,76,0.25);
      border-radius: 50px; color: #c9a84c;
      font-size: 0.75rem; font-weight: 600; letter-spacing: 3px;
      margin-bottom: 1.5rem;
    }
    .hero-title {
      font-size: clamp(2.5rem, 6vw, 4.5rem); font-weight: 800;
      color: #fff; line-height: 1.1; margin-bottom: 1.2rem;
      letter-spacing: -1px;
    }
    .gold { color: #c9a84c; }
    .hero-subtitle {
      font-size: 1.15rem; color: rgba(255,255,255,0.55);
      max-width: 550px; margin: 0 auto 2.5rem; line-height: 1.7;
    }
    .hero-actions {
      display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;
      margin-bottom: 3.5rem;
    }
    .btn {
      display: inline-flex; align-items: center; padding: 14px 32px;
      border-radius: 10px; font-weight: 600; font-size: 0.95rem;
      text-decoration: none; transition: all 0.3s ease; cursor: pointer; border: none;
    }
    .btn-primary {
      background: linear-gradient(135deg, #c9a84c 0%, #a88a3a 100%);
      color: #0a0e1a;
    }
    .btn-primary:hover {
      transform: translateY(-2px); box-shadow: 0 8px 30px rgba(201,168,76,0.3);
    }
    .btn-outline {
      background: transparent; color: #fff;
      border: 1px solid rgba(255,255,255,0.2);
    }
    .btn-outline:hover {
      border-color: rgba(255,255,255,0.5); background: rgba(255,255,255,0.05);
    }
    .btn-sm {
      padding: 8px 18px; font-size: 0.85rem; border-radius: 8px;
      background: linear-gradient(135deg, #c9a84c 0%, #a88a3a 100%);
      color: #0a0e1a;
    }
    .btn-sm:hover { transform: translateY(-1px); }
    .hero-stats {
      display: flex; justify-content: center; gap: 3rem; flex-wrap: wrap;
    }
    .stat { text-align: center; }
    .stat-number {
      display: block; font-size: 1.8rem; font-weight: 800; color: #fff;
    }
    .stat-label {
      color: rgba(255,255,255,0.4); font-size: 0.85rem;
    }

    /* Sections */
    .section-container {
      max-width: 1200px; margin: 0 auto; padding: 6rem 2rem;
    }
    .section-badge {
      display: inline-block; padding: 5px 16px;
      background: rgba(201,168,76,0.1); border: 1px solid rgba(201,168,76,0.2);
      border-radius: 50px; color: #c9a84c;
      font-size: 0.7rem; font-weight: 600; letter-spacing: 2px;
      margin-bottom: 1rem;
    }
    .section-title {
      font-size: 2.2rem; font-weight: 800; color: #fff;
      margin-bottom: 0.5rem;
    }
    .section-subtitle {
      color: rgba(255,255,255,0.45); font-size: 1.05rem; margin-bottom: 3rem;
    }
    .section-cta { text-align: center; margin-top: 3rem; }

    /* Featured Vehicles */
    .featured { background: #0a0e1a; }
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
      transform: translateY(-6px);
      border-color: rgba(201,168,76,0.2);
      box-shadow: 0 20px 40px rgba(0,0,0,0.3);
    }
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
    .card-badge.luxury {
      background: rgba(201,168,76,0.15); color: #c9a84c;
    }
    .card-badge.bike {
      background: rgba(120,200,150,0.15); color: #7cc896;
    }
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
    .card-footer {
      display: flex; align-items: center; justify-content: space-between;
    }
    .price-amount {
      font-size: 1.3rem; font-weight: 800; color: #c9a84c;
    }
    .price-period {
      color: rgba(255,255,255,0.35); font-size: 0.85rem;
    }
    .booked-label {
      color: rgba(255,255,255,0.3); font-size: 0.8rem; font-style: italic;
    }

    /* Why Us */
    .why-us {
      background: linear-gradient(180deg, #0d1117 0%, #0a0e1a 100%);
    }
    .features-grid {
      display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 1.5rem;
    }
    .feature-card {
      background: rgba(255,255,255,0.02);
      border: 1px solid rgba(255,255,255,0.06);
      border-radius: 16px; padding: 2rem; text-align: center;
      transition: all 0.3s ease;
    }
    .feature-card:hover {
      border-color: rgba(201,168,76,0.2);
      background: rgba(201,168,76,0.03);
    }
    .feature-icon {
      font-size: 2.5rem; margin-bottom: 1rem;
    }
    .feature-card h3 {
      color: #fff; font-size: 1.1rem; font-weight: 700; margin-bottom: 0.5rem;
    }
    .feature-card p {
      color: rgba(255,255,255,0.4); font-size: 0.9rem; line-height: 1.6;
    }

    @media (max-width: 768px) {
      .hero-stats { gap: 2rem; }
      .vehicle-grid { grid-template-columns: 1fr; }
    }

    
  `]
})
export class HomeComponent implements OnInit {
  featuredVehicles: Vehicle[] = [];

  constructor(private vehicleService: VehicleService) {}

  ngOnInit(): void {
    this.vehicleService.getAll().subscribe({
      next: (vehicles) => {
        this.featuredVehicles = vehicles.slice(0, 6);
      },
      error: (err) => console.error('Failed to load vehicles', err)
    });
  }

  onImageError(event: Event): void {
    (event.target as HTMLImageElement).src = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200" viewBox="0 0 320 200"><rect fill="%23141825" width="320" height="200"/><text fill="%23555" font-size="48" x="50%" y="50%" text-anchor="middle" dominant-baseline="middle">🚗</text></svg>');
  }
}
