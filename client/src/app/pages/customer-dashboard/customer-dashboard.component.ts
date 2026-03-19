import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookingService } from '../../services/booking.service';
import { Booking } from '../../models';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-customer-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="dashboard-page">
      <div class="dashboard-container">
        <div class="dashboard-header">
          <div>
            <span class="section-badge">MY ACCOUNT</span>
            <h1>Welcome, {{ username }}</h1>
            <p>View and manage your vehicle reservations</p>
          </div>
        </div>

        <div class="table-section">
          <h2>My Bookings</h2>
          <div class="table-wrapper">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>Vehicle</th>
                  <th>Start Date</th>
                  <th>End Date</th>
                  <th>Status</th>
                  <th>Total Price</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let booking of myBookings">
                  <td class="td-id">#{{ booking.id }}</td>
                  <td class="td-name">{{ booking.vehicleName }}</td>
                  <td>{{ booking.startDate | date:'mediumDate' }}</td>
                  <td>{{ booking.endDate | date:'mediumDate' }}</td>
                  <td>
                    <span class="status-badge"
                          [class.pending]="booking.status === 'Pending'"
                          [class.approved]="booking.status === 'Approved'"
                          [class.declined]="booking.status === 'Declined'">
                      {{ booking.status }}
                    </span>
                  </td>
                  <td class="td-price">₹{{ booking.totalPrice.toFixed(2) }}</td>
                </tr>
                <tr *ngIf="myBookings.length === 0 && !loading">
                  <td colspan="6" class="empty-row">
                    You have no active bookings. <a href="/vehicles">Browse vehicles</a> to make a reservation.
                  </td>
                </tr>
                <tr *ngIf="loading">
                  <td colspan="6" class="empty-row">Loading your bookings...</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .dashboard-page {
      min-height: 100vh;
      background: linear-gradient(180deg, #0a0e1a 0%, #0d1117 100%);
      padding-top: 72px;
    }
    .dashboard-container {
      max-width: 1000px; margin: 0 auto; padding: 3rem 2rem;
    }
    .dashboard-header { margin-bottom: 2.5rem; }
    .section-badge {
      display: inline-block; padding: 5px 16px;
      background: rgba(201,168,76,0.1); border: 1px solid rgba(201,168,76,0.2);
      border-radius: 50px; color: #c9a84c;
      font-size: 0.7rem; font-weight: 600; letter-spacing: 2px;
      margin-bottom: 0.5rem;
    }
    .dashboard-header h1 { color: #fff; font-size: 2rem; font-weight: 800; margin-bottom: 0.3rem; }
    .dashboard-header p { color: rgba(255,255,255,0.4); }

    .table-section {
      background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.06);
      border-radius: 16px; padding: 2rem;
    }
    .table-section h2 { color: #fff; font-size: 1.3rem; font-weight: 700; margin-bottom: 1.5rem; }
    .table-wrapper { overflow-x: auto; }
    .data-table { width: 100%; border-collapse: collapse; font-size: 0.95rem; }
    .data-table th {
      text-align: left; padding: 14px;
      color: rgba(255,255,255,0.35); font-weight: 600; font-size: 0.8rem;
      letter-spacing: 1px; text-transform: uppercase;
      border-bottom: 1px solid rgba(255,255,255,0.06);
    }
    .data-table td {
      padding: 16px 14px; color: rgba(255,255,255,0.7);
      border-bottom: 1px solid rgba(255,255,255,0.04);
    }
    .data-table tr:hover td { background: rgba(255,255,255,0.02); }
    .td-id { color: rgba(255,255,255,0.3); font-size: 0.85rem; }
    .td-name { color: #fff; font-weight: 600; }
    .td-price { color: #c9a84c; font-weight: 700; }
    
    .status-badge {
      padding: 4px 12px; border-radius: 6px; font-size: 0.75rem; font-weight: 600;
    }
    .status-badge.pending { background: rgba(201,168,76,0.12); color: #c9a84c; }
    .status-badge.approved { background: rgba(76,201,120,0.12); color: #4cc978; }
    .status-badge.declined { background: rgba(201,76,76,0.12); color: #c94c4c; }

    .empty-row { text-align: center; color: rgba(255,255,255,0.4); padding: 3rem 1rem !important; }
    .empty-row a { color: #c9a84c; font-weight: 500; }
    .empty-row a:hover { text-decoration: underline; }
  `]
})
export class CustomerDashboardComponent implements OnInit {
  myBookings: Booking[] = [];
  loading = true;
  username = '';

  constructor(
    private bookingService: BookingService,
    private authService: AuthService
  ) {
    this.username = this.authService.getUsername() || 'Customer';
  }

  ngOnInit(): void {
    this.loadMyBookings();
  }

  loadMyBookings(): void {
    this.bookingService.getAll().subscribe({
      next: (data) => {
        this.myBookings = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading bookings', err);
        this.loading = false;
      }
    });
  }

  isBookingActive(booking: Booking): boolean {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const endDate = new Date(booking.endDate);
    return endDate >= today;
  }
}
