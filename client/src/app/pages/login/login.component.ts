import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <section class="login-page">
      <div class="login-card">
        <div class="login-header">
          <span class="brand-icon">◆</span>
          <h2>{{ isRegister ? 'Create Account' : 'Welcome Back' }}</h2>
          <p>{{ isRegister ? 'Join LuxeDrive today' : 'Sign in to your account' }}</p>
        </div>

        <form (ngSubmit)="submit()">
          <div class="form-group">
            <label for="username">Username</label>
            <input type="text" id="username" [(ngModel)]="username" name="username"
                   required placeholder="Enter username">
          </div>
          <div class="form-group">
            <label for="password">Password</label>
            <input type="password" id="password" [(ngModel)]="password" name="password"
                   required placeholder="Enter password">
          </div>

          <div class="form-group" *ngIf="isRegister">
            <label for="role">Account Type</label>
            <select id="role" [(ngModel)]="role" name="role">
              <option value="Customer">Customer</option>
              <option value="Admin">Admin</option>
            </select>
          </div>

          <button type="submit" class="btn-submit" [disabled]="loading">
            {{ loading ? 'Please wait...' : (isRegister ? 'Create Account' : 'Sign In') }}
          </button>
        </form>

        <div class="error-message" *ngIf="errorMsg">{{ errorMsg }}</div>

        <div class="switch-mode">
          <button (click)="toggleMode()" class="link-btn">
            {{ isRegister ? 'Already have an account? Sign in' : "Don't have an account? Register" }}
          </button>
        </div>

        <div class="demo-credentials">
          <p class="demo-title">Demo Credentials</p>
          <div class="demo-row" (click)="fillDemo('admin', 'admin123')">
            <span class="demo-role">Admin</span>
            <span>admin / admin123</span>
          </div>
          <div class="demo-row" (click)="fillDemo('customer', 'customer123')">
            <span class="demo-role">Customer</span>
            <span>customer / customer123</span>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .login-page {
      min-height: 100vh;
      background: linear-gradient(135deg, #0a0e1a 0%, #1a1f35 50%, #0d1117 100%);
      display: flex; align-items: center; justify-content: center;
      padding: 2rem;
    }
    .login-card {
      width: 100%; max-width: 420px;
      background: rgba(255,255,255,0.03);
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 20px; padding: 2.5rem;
    }
    .login-header { text-align: center; margin-bottom: 2rem; }
    .brand-icon { color: #c9a84c; font-size: 2rem; display: block; margin-bottom: 1rem; }
    .login-header h2 { color: #fff; font-size: 1.5rem; font-weight: 700; margin-bottom: 0.3rem; }
    .login-header p { color: rgba(255,255,255,0.4); font-size: 0.9rem; }
    .form-group { margin-bottom: 1.2rem; }
    .form-group label {
      display: block; color: rgba(255,255,255,0.6); font-size: 0.85rem;
      font-weight: 500; margin-bottom: 0.4rem;
    }
    .form-group input, .form-group select {
      width: 100%; padding: 12px 16px; border-radius: 10px;
      border: 1px solid rgba(255,255,255,0.1);
      background: rgba(255,255,255,0.04); color: #fff;
      font-size: 0.95rem; transition: border-color 0.3s;
      box-sizing: border-box;
    }
    .form-group select option { background: #1a1f35; color: #fff; }
    .form-group input:focus, .form-group select:focus {
      outline: none; border-color: rgba(201,168,76,0.5);
    }
    .form-group input::placeholder { color: rgba(255,255,255,0.25); }
    .btn-submit {
      width: 100%; padding: 14px; border-radius: 10px; border: none;
      background: linear-gradient(135deg, #c9a84c 0%, #a88a3a 100%);
      color: #0a0e1a; font-size: 1rem; font-weight: 700; cursor: pointer;
      transition: all 0.3s ease; margin-top: 0.5rem;
    }
    .btn-submit:hover:not(:disabled) {
      transform: translateY(-1px); box-shadow: 0 8px 25px rgba(201,168,76,0.3);
    }
    .btn-submit:disabled { opacity: 0.5; cursor: not-allowed; }
    .error-message {
      background: rgba(201,76,76,0.1); border: 1px solid rgba(201,76,76,0.2);
      border-radius: 8px; padding: 0.8rem; margin-top: 1rem;
      color: #e05555; font-size: 0.85rem; text-align: center;
    }
    .switch-mode { text-align: center; margin-top: 1.5rem; }
    .link-btn {
      background: none; border: none; color: rgba(255,255,255,0.4);
      cursor: pointer; font-size: 0.85rem; transition: color 0.3s;
    }
    .link-btn:hover { color: #c9a84c; }
    .demo-credentials {
      margin-top: 2rem; padding-top: 1.5rem;
      border-top: 1px solid rgba(255,255,255,0.06);
    }
    .demo-title {
      text-align: center; color: rgba(255,255,255,0.3);
      font-size: 0.75rem; letter-spacing: 1px; text-transform: uppercase;
      margin-bottom: 0.8rem;
    }
    .demo-row {
      display: flex; justify-content: space-between; align-items: center;
      padding: 8px 12px; border-radius: 8px; cursor: pointer;
      color: rgba(255,255,255,0.4); font-size: 0.8rem;
      transition: all 0.2s;
    }
    .demo-row:hover { background: rgba(255,255,255,0.04); color: rgba(255,255,255,0.6); }
    .demo-role {
      padding: 2px 8px; border-radius: 4px; font-size: 0.7rem; font-weight: 600;
      background: rgba(201,168,76,0.1); color: #c9a84c;
    }
  `]
})
export class LoginComponent {
  username = '';
  password = '';
  role = 'Customer';
  isRegister = false;
  loading = false;
  errorMsg = '';

  constructor(private authService: AuthService, private router: Router) {}

  toggleMode() {
    this.isRegister = !this.isRegister;
    this.errorMsg = '';
  }

  fillDemo(username: string, password: string) {
    this.username = username;
    this.password = password;
    this.isRegister = false;
  }

  submit() {
    this.loading = true;
    this.errorMsg = '';

    const obs = this.isRegister
      ? this.authService.register({ username: this.username, password: this.password, role: this.role })
      : this.authService.login({ username: this.username, password: this.password });

    obs.subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/']);
      },
      error: (err) => {
        this.loading = false;
        if (err.status === 0) {
          this.errorMsg = 'Cannot connect to the server. Please ensure the backend is running on port 5000.';
        } else if (typeof err.error === 'string') {
          this.errorMsg = err.error;
        } else {
          this.errorMsg = err.error?.message || 'Authentication failed. Please try again.';
        }
      }
    });
  }
}
