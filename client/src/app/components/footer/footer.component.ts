import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="footer">
      <div class="footer-content">
        <div class="footer-brand">
          <span class="brand-icon">◆</span>
          <span class="brand-text">LuxeDrive</span>
        </div>
        <p class="footer-tagline">Premium Vehicle Rental Experience</p>
        <div class="footer-links">
          <a href="#">Privacy Policy</a>
          <span class="separator">·</span>
          <a href="#">Terms of Service</a>
          <span class="separator">·</span>
          <a href="#">Contact</a>
        </div>
        <p class="copyright">© 2026 LuxeDrive. All rights reserved.</p>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background: #060912;
      border-top: 1px solid rgba(255,255,255,0.06);
      padding: 3rem 2rem 2rem;
      text-align: center;
    }
    .footer-content {
      max-width: 1280px; margin: 0 auto;
    }
    .footer-brand {
      display: flex; align-items: center; justify-content: center; gap: 10px; margin-bottom: 0.5rem;
    }
    .brand-icon { color: #c9a84c; font-size: 1.2rem; }
    .brand-text {
      font-size: 1.3rem; font-weight: 700; letter-spacing: 1px;
      background: linear-gradient(135deg, #ffffff 0%, #c9a84c 100%);
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    }
    .footer-tagline {
      color: rgba(255,255,255,0.4); font-size: 0.9rem; margin-bottom: 1.5rem;
    }
    .footer-links {
      display: flex; justify-content: center; gap: 8px; margin-bottom: 1.5rem;
    }
    .footer-links a {
      color: rgba(255,255,255,0.5); text-decoration: none; font-size: 0.85rem;
      transition: color 0.3s;
    }
    .footer-links a:hover { color: #c9a84c; }
    .separator { color: rgba(255,255,255,0.2); }
    .copyright { color: rgba(255,255,255,0.25); font-size: 0.8rem; }
  `]
})
export class FooterComponent {}
