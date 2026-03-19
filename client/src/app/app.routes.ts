import { NgModule } from '@angular/core';
import { RouterModule, Routes, ExtraOptions } from '@angular/router';
// import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { VehiclesComponent } from './pages/vehicles/vehicles.component';
import { BookingComponent } from './pages/booking/booking.component';
import { LoginComponent } from './pages/login/login.component';
import { AdminComponent } from './pages/admin/admin.component';
import { CustomerDashboardComponent } from './pages/customer-dashboard/customer-dashboard.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'LuxeDrive | Premium Vehicle Rental' },
  { path: 'vehicles', component: VehiclesComponent, title: 'Our Fleet | LuxeDrive' },
  { path: 'booking/:id', component: BookingComponent, title: 'Book Vehicle | LuxeDrive', canActivate: [authGuard] },
  { path: 'login', component: LoginComponent, title: 'Sign In | LuxeDrive' },
  { path: 'admin', component: AdminComponent, title: 'Admin Dashboard | LuxeDrive', canActivate: [authGuard], data: { role: 'Admin' } },
  { path: 'my-bookings', component: CustomerDashboardComponent, title: 'My Bookings | LuxeDrive', canActivate: [authGuard] },
  { path: '**', redirectTo: '' }
];

// Enable scroll restoration
const routerOptions: ExtraOptions = {
  scrollPositionRestoration: 'enabled', // <-- ensures page starts at top
  anchorScrolling: 'enabled'            // optional, scrolls to anchors
};

@NgModule({
  imports: [RouterModule.forRoot(routes, routerOptions)],
  exports: [RouterModule]
})
export class AppRoutingModule {}