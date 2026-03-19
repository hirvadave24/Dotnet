import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar">
      <div class="nav-container">
        <a routerLink="/" class="nav-brand">
          <span class="brand-icon">◆</span>
          <span class="brand-text">LuxeDrive</span>
        </a>

        <button class="nav-toggle" (click)="menuOpen = !menuOpen" [class.active]="menuOpen">
          <span></span><span></span><span></span>
        </button>

        <ul class="nav-links" [class.open]="menuOpen">
          <li><a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}" (click)="menuOpen=false">Home</a></li>
          <li><a routerLink="/vehicles" routerLinkActive="active" (click)="menuOpen=false">Vehicles</a></li>
          <li *ngIf="auth.isAdmin()"><a routerLink="/admin" routerLinkActive="active" (click)="menuOpen=false">Admin</a></li>
          <li *ngIf="(isLoggedIn$ | async) && !auth.isAdmin()"><a routerLink="/my-bookings" routerLinkActive="active" (click)="menuOpen=false">My Bookings</a></li>
          <li *ngIf="!(isLoggedIn$ | async)"><a routerLink="/login" routerLinkActive="active" class="nav-btn" (click)="menuOpen=false">Sign In</a></li>
          <li *ngIf="isLoggedIn$ | async" class="user-info">
            <span class="username">{{ auth.getUsername() }}</span>
            <button class="nav-btn logout-btn" (click)="logout()">Logout</button>
          </li>
        </ul>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
      background: rgba(10, 14, 26, 0.92);
      backdrop-filter: blur(20px);
      border-bottom: 1px solid rgba(255,255,255,0.06);
      padding: 0 2rem; height: 72px;
      display: flex; align-items: center;
    }
    .nav-container {
      max-width: 1280px; margin: 0 auto; width: 100%;
      display: flex; align-items: center; justify-content: space-between;
    }
    .nav-brand {
      display: flex; align-items: center; gap: 10px;
      text-decoration: none; font-size: 1.5rem; font-weight: 700;
    }
    .brand-icon {
      color: #c9a84c; font-size: 1.3rem;
    }
    .brand-text {
      background: linear-gradient(135deg, #ffffff 0%, #c9a84c 100%);
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;
      letter-spacing: 1px;
    }
    .nav-links {
      display: flex; align-items: center; gap: 8px;
      list-style: none; margin: 0; padding: 0;
    }
    .nav-links a {
      text-decoration: none; color: rgba(255,255,255,0.7);
      padding: 8px 18px; border-radius: 8px; font-weight: 500;
      transition: all 0.3s ease; font-size: 0.95rem;
    }
    .nav-links a:hover, .nav-links a.active {
      color: #fff; background: rgba(201,168,76,0.12);
    }
    .nav-btn {
      background: linear-gradient(135deg, #c9a84c 0%, #a88a3a 100%) !important;
      color: #0a0e1a !important; font-weight: 600 !important;
      border: none; cursor: pointer;
    }
    .nav-btn:hover {
      transform: translateY(-1px); box-shadow: 0 4px 15px rgba(201,168,76,0.3);
    }
    .user-info {
      display: flex; align-items: center; gap: 12px;
    }
    .username {
      color: rgba(255,255,255,0.7); font-size: 0.9rem;
    }
    .logout-btn {
      font-size: 0.85rem !important; padding: 6px 14px !important;
      border-radius: 6px !important;
    }
    .nav-toggle {
      display: none; flex-direction: column; gap: 5px;
      background: none; border: none; cursor: pointer; padding: 6px;
    }
    .nav-toggle span {
      width: 24px; height: 2px; background: #fff;
      transition: 0.3s;
    }
    @media (max-width: 768px) {
      .nav-toggle { display: flex; }
      .nav-links {
        position: fixed; top: 72px; left: 0; right: 0;
        background: rgba(10,14,26,0.98); flex-direction: column;
        padding: 1rem; gap: 4px;
        transform: translateY(-120%); transition: transform 0.3s ease;
      }
      .nav-links.open { transform: translateY(0); }
      .nav-links a { width: 100%; text-align: center; }
    }
  `]
})
export class NavbarComponent {
  menuOpen = false;
  isLoggedIn$ = this.auth.isLoggedIn$;

  // constructor(public auth: AuthService) {}
  constructor(public auth: AuthService, private router: Router) {} // <-- inject router
  logout() {
    this.auth.logout();
    this.menuOpen = false;
    this.router.navigate(['/']);
  }
}
