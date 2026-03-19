import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { VehicleService } from '../../services/vehicle.service';
import { BookingService } from '../../services/booking.service';
import { Vehicle, Booking, CreateVehicle } from '../../models';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="admin-page">
      <div class="admin-container">
        <div class="admin-header">
          <div>
            <span class="section-badge">ADMIN PANEL</span>
            <h1>Dashboard</h1>
          </div>
        </div>

        <!-- Stats Cards -->
        <div class="stats-grid">
          <div class="stat-card">
            <span class="stat-icon">🚗</span>
            <div>
              <span class="stat-value">{{ vehicles.length }}</span>
              <span class="stat-label">Total Vehicles</span>
            </div>
          </div>
          <div class="stat-card">
            <span class="stat-icon">✅</span>
            <div>
              <span class="stat-value">{{ availableCount }}</span>
              <span class="stat-label">Available</span>
            </div>
          </div>
          <div class="stat-card">
            <span class="stat-icon">📋</span>
            <div>
              <span class="stat-value">{{ bookings.length }}</span>
              <span class="stat-label">Bookings</span>
            </div>
          </div>
        </div>

        <!-- Add Vehicle Form -->
        <div class="form-section">
          <div class="section-header">
            <h2>{{ editingId ? 'Edit Vehicle' : 'Add New Vehicle' }}</h2>
            <button *ngIf="editingId" class="btn-cancel" (click)="resetForm()">Cancel Edit</button>
          </div>
          <form (ngSubmit)="saveVehicle()" class="add-form">
            <div class="form-grid">
              <div class="form-group">
                <label>Vehicle Name</label>
                <input type="text" [(ngModel)]="newVehicle.name" name="name" required placeholder="e.g. BMW X5">
              </div>
              <div class="form-group">
                <label>Model</label>
                <input type="text" [(ngModel)]="newVehicle.model" name="model" required placeholder="e.g. 2024 xDrive">
              </div>
              <div class="form-group">
                <label>Category</label>
                <select [(ngModel)]="newVehicle.category" name="category">
                  <option value="Car">Car</option>
                  <option value="Bike">Bike</option>
                  <option value="Luxury">Luxury</option>
                </select>
              </div>
              <div class="form-group">
                <label>City</label>
                <select [(ngModel)]="newVehicle.city" name="city">
                  <option value="Ahmedabad">Ahmedabad</option>
                  <option value="Surat">Surat</option>
                  <option value="Mumbai">Mumbai</option>
                  <option value="Delhi">Delhi</option>
                  <option value="Bangalore">Bangalore</option>
                  <option value="Pune">Pune</option>
                  <option value="Jaipur">Jaipur</option>
                </select>
              </div>
              <div class="form-group">
                <label>Daily Rate (₹)</label>
                <input type="number" [(ngModel)]="newVehicle.dailyRate" name="dailyRate" required min="1">
              </div>
              <div class="form-group address-group">
                <label>Pickup Address</label>
                <input type="text" [(ngModel)]="newVehicle.pickupAddress" name="pickupAddress" required placeholder="e.g. Airport Branch, Terminal 1">
              </div>
              <div class="form-group">
                <label>Image URL</label>
                <input type="text" [(ngModel)]="newVehicle.imageUrl" name="imageUrl" placeholder="/assets/images/...">
              </div>
              <div class="form-group checkbox-group">
                <label>
                  <input type="checkbox" [(ngModel)]="newVehicle.isAvailable" name="isAvailable">
                  Available for Booking
                </label>
              </div>
            </div>
            <button type="submit" class="btn-add">
              {{ editingId ? 'Update Vehicle' : '+ Add Vehicle' }}
            </button>
          </form>
        </div>

        <!-- Vehicle Table -->
        <div class="table-section">
          <h2>Manage Vehicles</h2>
          <div class="table-wrapper">
            <table class="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Model</th>
                  <th>City</th>
                  <th>Daily Rate</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let vehicle of vehicles">
                  <td class="td-id">{{ vehicle.id }}</td>
                  <td class="td-name">{{ vehicle.name }}</td>
                  <td>
                    <span class="table-badge" [class.luxury]="vehicle.category === 'Luxury'"
                          [class.bike]="vehicle.category === 'Bike'">{{ vehicle.category }}</span>
                  </td>
                  <td class="td-model">{{ vehicle.model }}</td>
                  <td>📍 {{ vehicle.city }}</td>
                  <td class="td-price">₹{{ vehicle.dailyRate }}</td>
                  <td>
                    <span class="status-badge" [class.available]="vehicle.isAvailable"
                          [class.booked]="!vehicle.isAvailable">
                      {{ vehicle.isAvailable ? 'Available' : 'Booked' }}
                    </span>
                  </td>
                  <td class="td-actions">
                    <button class="action-btn edit" (click)="editVehicle(vehicle)">Edit</button>
                    <button class="action-btn delete" (click)="deleteVehicle(vehicle.id)">Delete</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Bookings Table -->
        <div class="table-section">
          <h2>Recent Bookings</h2>
          <div class="table-wrapper">
            <table class="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Customer</th>
                  <th>Vehicle</th>
                  <th>Start Date</th>
                  <th>End Date</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let booking of bookings">
                  <td class="td-id">{{ booking.id }}</td>
                  <td>{{ booking.customerName }}</td>
                  <td class="td-name">{{ booking.vehicleName }}</td>
                  <td>{{ booking.startDate | date:'mediumDate' }}</td>
                  <td>{{ booking.endDate | date:'mediumDate' }}</td>
                  <td class="td-price">₹{{ booking.totalPrice.toFixed(2) }}</td>
                  <td>
                    <span class="status-badge"
                          [class.pending]="booking.status === 'Pending'"
                          [class.approved]="booking.status === 'Approved'"
                          [class.declined]="booking.status === 'Declined'">
                      {{ booking.status }}
                    </span>
                  </td>
                  <td class="td-actions">
                    <button *ngIf="booking.status === 'Pending'" class="action-btn approve" (click)="approveBooking(booking.id)">Approve</button>
                    <button *ngIf="booking.status === 'Pending'" class="action-btn decline" (click)="declineBooking(booking.id)">Decline</button>
                    <button class="action-btn delete" (click)="deleteBooking(booking.id)">Cancel</button>
                  </td>
                </tr>
                <tr *ngIf="bookings.length === 0">
                  <td colspan="8" class="empty-row">No bookings yet</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .admin-page {
      min-height: 100vh;
      background: linear-gradient(180deg, #0a0e1a 0%, #0d1117 100%);
      padding-top: 72px;
    }
    .admin-container {
      max-width: 1200px; margin: 0 auto; padding: 3rem 2rem;
    }
    .admin-header {
      display: flex; justify-content: space-between; align-items: center;
      margin-bottom: 2rem;
    }
    .section-badge {
      display: inline-block; padding: 5px 16px;
      background: rgba(201,168,76,0.1); border: 1px solid rgba(201,168,76,0.2);
      border-radius: 50px; color: #c9a84c;
      font-size: 0.7rem; font-weight: 600; letter-spacing: 2px;
      margin-bottom: 0.5rem;
    }
    .admin-header h1 { color: #fff; font-size: 2rem; font-weight: 800; }

    /* Stats */
    .stats-grid {
      display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-bottom: 2rem;
    }
    .stat-card {
      background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.06);
      border-radius: 14px; padding: 1.5rem;
      display: flex; align-items: center; gap: 1rem;
    }
    .stat-icon { font-size: 2rem; }
    .stat-value { display: block; font-size: 1.8rem; font-weight: 800; color: #fff; }
    .stat-label { color: rgba(255,255,255,0.4); font-size: 0.85rem; }

    /* Form */
    .form-section {
      background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.06);
      border-radius: 16px; padding: 2rem; margin-bottom: 2rem;
    }
    .section-header {
      display: flex; justify-content: space-between; align-items: center;
      margin-bottom: 1.5rem;
    }
    .section-header h2, .table-section h2 {
      color: #fff; font-size: 1.3rem; font-weight: 700;
    }
    .btn-cancel {
      padding: 6px 16px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.15);
      background: transparent; color: rgba(255,255,255,0.5); cursor: pointer;
      font-size: 0.85rem; transition: 0.3s;
    }
    .btn-cancel:hover { border-color: #e05555; color: #e05555; }
    .form-grid {
      display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      gap: 1rem;
    }
    .form-group { margin-bottom: 0; }
    .form-group label {
      display: block; color: rgba(255,255,255,0.6); font-size: 0.85rem;
      font-weight: 500; margin-bottom: 0.3rem;
    }
    .form-group input, .form-group select {
      width: 100%; padding: 10px 14px; border-radius: 8px;
      border: 1px solid rgba(255,255,255,0.1);
      background: rgba(255,255,255,0.04); color: #fff;
      font-size: 0.9rem; box-sizing: border-box;
    }
    .form-group select option { background: #1a1f35; color: #fff; }
    .form-group input:focus, .form-group select:focus {
      outline: none; border-color: rgba(201,168,76,0.5);
    }
    .checkbox-group label {
      display: flex; align-items: center; gap: 8px; cursor: pointer;
    }
    .checkbox-group input[type="checkbox"] { width: auto; }
    .btn-add {
      margin-top: 1rem; padding: 12px 28px; border-radius: 10px; border: none;
      background: linear-gradient(135deg, #c9a84c 0%, #a88a3a 100%);
      color: #0a0e1a; font-size: 0.95rem; font-weight: 700; cursor: pointer;
      transition: all 0.3s ease;
    }
    .btn-add:hover {
      transform: translateY(-1px); box-shadow: 0 6px 20px rgba(201,168,76,0.3);
    }

    /* Table */
    .table-section {
      background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.06);
      border-radius: 16px; padding: 2rem; margin-bottom: 2rem;
    }
    .table-section h2 { margin-bottom: 1.2rem; }
    .table-wrapper { overflow-x: auto; }
    .data-table {
      width: 100%; border-collapse: collapse; font-size: 0.9rem;
    }
    .data-table th {
      text-align: left; padding: 12px 14px;
      color: rgba(255,255,255,0.35); font-weight: 600; font-size: 0.75rem;
      letter-spacing: 1px; text-transform: uppercase;
      border-bottom: 1px solid rgba(255,255,255,0.06);
    }
    .data-table td {
      padding: 14px; color: rgba(255,255,255,0.7);
      border-bottom: 1px solid rgba(255,255,255,0.04);
    }
    .data-table tr:hover td { background: rgba(255,255,255,0.02); }
    .td-id { color: rgba(255,255,255,0.3); font-size: 0.8rem; }
    .td-name { color: #fff; font-weight: 600; }
    .td-model { color: rgba(255,255,255,0.5); }
    .td-price { color: #c9a84c; font-weight: 700; }
    .table-badge {
      padding: 3px 10px; border-radius: 5px; font-size: 0.7rem; font-weight: 600;
      background: rgba(100,130,220,0.15); color: #8aa0e0;
    }
    .table-badge.luxury { background: rgba(201,168,76,0.15); color: #c9a84c; }
    .table-badge.bike { background: rgba(120,200,150,0.15); color: #7cc896; }
    .status-badge {
      padding: 3px 10px; border-radius: 5px; font-size: 0.7rem; font-weight: 600;
    }
    .status-badge.available { background: rgba(76,201,120,0.12); color: #4cc978; }
    .status-badge.booked { background: rgba(201,76,76,0.12); color: #c94c4c; }
    .status-badge.pending { background: rgba(201,168,76,0.12); color: #c9a84c; }
    .status-badge.approved { background: rgba(76,201,120,0.12); color: #4cc978; }
    .status-badge.declined { background: rgba(201,76,76,0.12); color: #c94c4c; }
    .td-actions { display: flex; gap: 6px; }
    .action-btn {
      padding: 5px 12px; border-radius: 6px; border: none;
      cursor: pointer; font-size: 0.78rem; font-weight: 600; transition: 0.3s;
    }
    .action-btn.edit {
      background: rgba(100,130,220,0.12); color: #8aa0e0;
    }
    .action-btn.edit:hover { background: rgba(100,130,220,0.25); }
    .action-btn.approve {
      background: rgba(76,201,120,0.12); color: #4cc978;
    }
    .action-btn.approve:hover { background: rgba(76,201,120,0.25); }
    .action-btn.decline {
      background: rgba(220,160,60,0.12); color: #dcaa3c;
    }
    .action-btn.decline:hover { background: rgba(220,160,60,0.25); }
    .action-btn.delete {
      background: rgba(201,76,76,0.12); color: #c94c4c;
    }
    .action-btn.delete:hover { background: rgba(201,76,76,0.25); }
    .empty-row {
      text-align: center; color: rgba(255,255,255,0.3); font-style: italic;
    }

    @media (max-width: 768px) {
      .stats-grid { grid-template-columns: 1fr; }
      .form-grid { grid-template-columns: 1fr; }
    }
  `]
})
export class AdminComponent implements OnInit {
  vehicles: Vehicle[] = [];
  bookings: Booking[] = [];
  editingId: number | null = null;
  newVehicle: CreateVehicle = {
    name: '', category: 'Car', model: '', city: 'Ahmedabad',
    pickupAddress: '', dailyRate: 0, imageUrl: '', isAvailable: true
  };

  get availableCount(): number {
    return this.vehicles.filter(v => v.isAvailable).length;
  }

  constructor(
    private vehicleService: VehicleService,
    private bookingService: BookingService
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.vehicleService.getAll().subscribe(data => this.vehicles = data);
    this.bookingService.getAll().subscribe({
      next: data => this.bookings = data,
      error: () => this.bookings = []
    });
  }

  saveVehicle(): void {
    if (this.editingId) {
      this.vehicleService.update(this.editingId, this.newVehicle).subscribe({
        next: () => {
          this.resetForm();
          this.loadData();
        },
        error: (err) => alert('Error updating vehicle: ' + (err.error?.message || err.message))
      });
    } else {
      this.vehicleService.create(this.newVehicle).subscribe({
        next: () => {
          this.resetForm();
          this.loadData();
        },
        error: (err) => alert('Error adding vehicle: ' + (err.error?.message || err.message))
      });
    }
  }

  editVehicle(vehicle: Vehicle): void {
    this.editingId = vehicle.id;
    this.newVehicle = {
      name: vehicle.name,
      category: vehicle.category,
      model: vehicle.model,
      city: vehicle.city,
      pickupAddress: vehicle.pickupAddress,
      dailyRate: vehicle.dailyRate,
      imageUrl: vehicle.imageUrl,
      isAvailable: vehicle.isAvailable
    };
  }

  deleteVehicle(id: number): void {
    if (confirm('Delete this vehicle?')) {
      this.vehicleService.delete(id).subscribe({
        next: () => this.loadData(),
        error: (err) => alert('Error deleting vehicle. Ensure no bookings depend on it. ' + (err.error?.message || err.message))
      });
    }
  }

  approveBooking(id: number): void {
    this.bookingService.updateStatus(id, 'Approved').subscribe({
      next: () => this.loadData(),
      error: (err) => alert('Error approving booking: ' + (err.error?.message || err.message))
    });
  }

  declineBooking(id: number): void {
    if (confirm('Decline this booking? The vehicle will become available again.')) {
      this.bookingService.updateStatus(id, 'Declined').subscribe({
        next: () => this.loadData(),
        error: (err) => alert('Error declining booking: ' + (err.error?.message || err.message))
      });
    }
  }

  deleteBooking(id: number): void {
    if (confirm('Cancel this booking?')) {
      this.bookingService.delete(id).subscribe({
        next: () => this.loadData(),
        error: (err) => alert('Error deleting booking: ' + (err.error?.message || err.message))
      });
    }
  }

  resetForm(): void {
    this.editingId = null;
    this.newVehicle = {
      name: '', category: 'Car', model: '', city: 'Ahmedabad',
      pickupAddress: '', dailyRate: 0, imageUrl: '', isAvailable: true
    };
  }
}
