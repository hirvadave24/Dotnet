import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { VehicleService } from '../../services/vehicle.service';
import { BookingService } from '../../services/booking.service';
import { Vehicle, CreateBooking } from '../../models';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <section class="booking-page">
      <div class="booking-container" *ngIf="vehicle">
        <div class="booking-header">
          <a routerLink="/vehicles" class="back-link">← Back to Vehicles</a>
          <span class="section-badge">BOOKING</span>
          <h1>Reserve Your Ride</h1>
        </div>

        <div class="booking-grid">
          <!-- Vehicle Info -->
          <div class="vehicle-info-card">
            <div class="info-image">
              <img *ngIf="vehicle.imageUrl" [src]="vehicle.imageUrl" [alt]="vehicle.name" class="info-img">
            </div>
            <div class="info-body">
              <span class="card-badge" [class.luxury]="vehicle.category === 'Luxury'"
                    [class.bike]="vehicle.category === 'Bike'">{{ vehicle.category }}</span>
              <h2>{{ vehicle.name }}</h2>
              <p class="info-model">{{ vehicle.model }}</p>
              <div class="info-price">
                <span class="price">₹{{ vehicle.dailyRate }}</span>
                <span class="per-day">/day</span>
              </div>
            </div>
          </div>

          <!-- Booking Form (Two-way Binding with ngModel) -->
          <div class="booking-form-card">
            <h3>Booking Details</h3>
            <form (ngSubmit)="submitBooking()" #bookingForm="ngForm">
              <!-- Customer Name removed, handled by backend via Auth Token -->

              <div class="form-row">
                <div class="form-group">
                  <label for="startDate">Pick-up Date</label>
                  <input type="date" id="startDate" [(ngModel)]="booking.startDate"
                         name="startDate" required #startField="ngModel"
                         [min]="today">
                  <span class="error" *ngIf="startField.invalid && startField.touched">
                    Start date is required
                  </span>
                </div>
                <div class="form-group">
                  <label for="endDate">Return Date</label>
                  <input type="date" id="endDate" [(ngModel)]="booking.endDate"
                         name="endDate" required #endField="ngModel"
                         [min]="booking.startDate || today">
                  <span class="error" *ngIf="endField.invalid && endField.touched">
                    End date is required
                  </span>
                </div>
              </div>

              <!-- Price Preview -->
              <div class="price-preview" *ngIf="calculatedDays > 0">
                <div class="price-row">
                  <span>{{ calculatedDays }} day{{ calculatedDays !== 1 ? 's' : '' }} × ₹{{ vehicle.dailyRate }}</span>
                  <span class="preview-total">₹{{ calculatedTotal.toFixed(2) }}</span>
                </div>
              </div>

              <button type="submit" class="btn-submit"
                      [disabled]="bookingForm.invalid || submitting">
                {{ submitting ? 'Processing...' : 'Confirm Booking' }}
              </button>
            </form>

            <!-- Success Message -->
            <div class="success-message" *ngIf="bookingSuccess">
              <span class="success-icon">✓</span>
              <h4>Booking Confirmed!</h4>
              <p>Your {{ vehicle.name }} has been reserved.</p>
              
              <div class="pickup-info-box">
                <span class="pickup-label">Pickup Location & Instructions</span>
                <p class="pickup-address">📍 {{ vehicle.pickupAddress }}</p>
                <span class="pickup-note">Please carry your ID and driving license.</span>
              </div>

              <p class="success-total">Total: ₹{{ lastBookingTotal.toFixed(2) }}</p>
              <a routerLink="/vehicles" class="btn-back">Browse More Vehicles</a>
            </div>

            <div class="error-message" *ngIf="errorMsg">
              <p>{{ errorMsg }}</p>
            </div>
          </div>
        </div>
      </div>

      <div class="loading" *ngIf="!vehicle">
        <div class="spinner"></div>
        <p>Loading vehicle details...</p>
      </div>
    </section>
  `,
  styles: [`
    .booking-page {
      min-height: 100vh;
      background: linear-gradient(180deg, #0a0e1a 0%, #0d1117 100%);
      padding-top: 72px;
    }
    .booking-container {
      max-width: 1000px; margin: 0 auto; padding: 3rem 2rem;
    }
    .booking-header { margin-bottom: 2rem; }
    .back-link {
      color: rgba(255,255,255,0.4); text-decoration: none;
      font-size: 0.9rem; display: inline-block; margin-bottom: 1rem;
      transition: color 0.3s;
    }
    .back-link:hover { color: #c9a84c; }
    .section-badge {
      display: inline-block; padding: 5px 16px;
      background: rgba(201,168,76,0.1); border: 1px solid rgba(201,168,76,0.2);
      border-radius: 50px; color: #c9a84c;
      font-size: 0.7rem; font-weight: 600; letter-spacing: 2px;
      margin-bottom: 0.5rem;
    }
    .booking-header h1 {
      font-size: 2rem; font-weight: 800; color: #fff;
    }
    .booking-grid {
      display: grid; grid-template-columns: 1fr 1fr; gap: 2rem;
      align-items: start;
    }
    .vehicle-info-card {
      background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.06);
      border-radius: 16px; overflow: hidden;
    }
    .info-image {
      height: 220px;
      background: linear-gradient(135deg, #141825 0%, #1d2238 100%);
      overflow: hidden;
    }
    .info-img {
      width: 100%; height: 100%; object-fit: cover;
    }
    .info-body { padding: 1.5rem; }
    .card-badge {
      display: inline-block; padding: 4px 12px; border-radius: 6px;
      font-size: 0.7rem; font-weight: 600; letter-spacing: 1px;
      background: rgba(100,130,220,0.15); color: #8aa0e0;
      margin-bottom: 0.8rem;
    }
    .card-badge.luxury { background: rgba(201,168,76,0.15); color: #c9a84c; }
    .card-badge.bike { background: rgba(120,200,150,0.15); color: #7cc896; }
    .info-body h2 { color: #fff; font-size: 1.5rem; font-weight: 700; margin-bottom: 0.3rem; }
    .info-model { color: rgba(255,255,255,0.4); font-size: 0.9rem; margin-bottom: 1rem; }
    .info-price { }
    .price { font-size: 2rem; font-weight: 800; color: #c9a84c; }
    .per-day { color: rgba(255,255,255,0.35); font-size: 0.9rem; }

    .booking-form-card {
      background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.06);
      border-radius: 16px; padding: 2rem;
    }
    .booking-form-card h3 {
      color: #fff; font-size: 1.3rem; font-weight: 700; margin-bottom: 1.5rem;
    }
    .form-group {
      margin-bottom: 1.2rem;
    }
    .form-group label {
      display: block; color: rgba(255,255,255,0.6); font-size: 0.85rem;
      font-weight: 500; margin-bottom: 0.4rem;
    }
    .form-group input {
      width: 100%; padding: 12px 16px; border-radius: 10px;
      border: 1px solid rgba(255,255,255,0.1);
      background: rgba(255,255,255,0.04); color: #fff;
      font-size: 0.95rem; transition: border-color 0.3s;
      box-sizing: border-box;
    }
    .form-group input:focus {
      outline: none; border-color: rgba(201,168,76,0.5);
    }
    .form-group input::placeholder { color: rgba(255,255,255,0.25); }
    .form-row {
      display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;
    }
    .error {
      color: #e05555; font-size: 0.78rem; margin-top: 4px; display: block;
    }
    .price-preview {
      background: rgba(201,168,76,0.06); border: 1px solid rgba(201,168,76,0.15);
      border-radius: 10px; padding: 1rem 1.2rem; margin-bottom: 1.5rem;
    }
    .price-row {
      display: flex; justify-content: space-between; align-items: center;
      color: rgba(255,255,255,0.6); font-size: 0.95rem;
    }
    .preview-total { font-size: 1.3rem; font-weight: 800; color: #c9a84c; }
    .btn-submit {
      width: 100%; padding: 14px; border-radius: 10px; border: none;
      background: linear-gradient(135deg, #c9a84c 0%, #a88a3a 100%);
      color: #0a0e1a; font-size: 1rem; font-weight: 700; cursor: pointer;
      transition: all 0.3s ease;
    }
    .btn-submit:hover:not(:disabled) {
      transform: translateY(-1px); box-shadow: 0 8px 25px rgba(201,168,76,0.3);
    }
    .btn-submit:disabled { opacity: 0.5; cursor: not-allowed; }
    .success-message {
      text-align: center; padding: 2rem 0;
    }
    .success-icon {
      display: inline-flex; width: 50px; height: 50px; border-radius: 50%;
      background: rgba(76,201,120,0.15); color: #4cc978;
      font-size: 1.5rem; align-items: center; justify-content: center;
      margin-bottom: 1rem;
    }
    .success-message h4 { color: #fff; font-size: 1.2rem; margin-bottom: 0.4rem; }
    .success-message p { color: rgba(255,255,255,0.5); font-size: 0.9rem; }
    .success-total { color: #c9a84c !important; font-size: 1.3rem !important; font-weight: 700; margin-top: 0.5rem; }
    .btn-back {
      display: inline-block; margin-top: 1.5rem; padding: 10px 24px;
      background: rgba(255,255,255,0.06); color: #fff; border-radius: 8px;
      text-decoration: none; font-size: 0.9rem;
      transition: 0.3s;
    }
    .btn-back:hover { background: rgba(255,255,255,0.1); }
    .pickup-info-box {
      background: rgba(100, 130, 220, 0.08); border: 1px solid rgba(100, 130, 220, 0.2);
      border-radius: 10px; padding: 1.2rem; margin: 1.5rem 0; text-align: left;
    }
    .pickup-label { display: block; color: #8aa0e0; font-size: 0.8rem; font-weight: 600; text-transform: uppercase; margin-bottom: 0.5rem; letter-spacing: 1px; }
    .pickup-address { color: #fff !important; font-size: 1.05rem !important; line-height: 1.4; margin-bottom: 0.5rem !important; }
    .pickup-note { display: block; color: rgba(255,255,255,0.4); font-size: 0.8rem; font-style: italic; }
    .error-message {
      background: rgba(201,76,76,0.1); border: 1px solid rgba(201,76,76,0.2);
      border-radius: 10px; padding: 1rem; margin-top: 1rem;
      color: #e05555; font-size: 0.9rem;
    }
    .loading {
      display: flex; flex-direction: column; align-items: center;
      justify-content: center; min-height: 60vh; color: rgba(255,255,255,0.4);
    }
    .spinner {
      width: 40px; height: 40px; border: 3px solid rgba(255,255,255,0.1);
      border-top-color: #c9a84c; border-radius: 50%;
      animation: spin 0.8s linear infinite; margin-bottom: 1rem;
    }
    @keyframes spin { to { transform: rotate(360deg); } }

    @media (max-width: 768px) {
      .booking-grid { grid-template-columns: 1fr; }
    }
  `]
})
export class BookingComponent implements OnInit {
  vehicle: Vehicle | null = null;
  booking: CreateBooking = {
    vehicleId: 0,
    customerName: '',
    startDate: '',
    endDate: ''
  };
  today: string;
  submitting = false;
  bookingSuccess = false;
  lastBookingTotal = 0;
  errorMsg = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private vehicleService: VehicleService,
    private bookingService: BookingService
  ) {
    const now = new Date();
    this.today = now.toISOString().split('T')[0];
  }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.booking.vehicleId = id;
      this.vehicleService.getById(id).subscribe({
        next: (v) => this.vehicle = v,
        error: () => this.router.navigate(['/vehicles'])
      });
    }
  }

  get calculatedDays(): number {
    if (!this.booking.startDate || !this.booking.endDate) return 0;
    const start = new Date(this.booking.startDate);
    const end = new Date(this.booking.endDate);
    const diff = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 0;
  }

  get calculatedTotal(): number {
    if (!this.vehicle) return 0;
    return this.calculatedDays * this.vehicle.dailyRate;
  }

  submitBooking(): void {
    this.submitting = true;
    this.errorMsg = '';
    this.bookingService.create(this.booking).subscribe({
      next: (result) => {
        this.bookingSuccess = true;
        this.lastBookingTotal = result.totalPrice;
        this.submitting = false;
      },
      error: (err) => {
        if (err.status === 0) {
          this.errorMsg = 'Cannot connect to the server. Please ensure the backend is running.';
        } else if (typeof err.error === 'string') {
          this.errorMsg = err.error;
        } else {
          this.errorMsg = err.error?.message || 'Failed to create booking. Please try again.';
        }
        this.submitting = false;
      }
    });
  }
}
