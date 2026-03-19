// import { Component } from '@angular/core';
// import { RouterOutlet } from '@angular/router';
// import { NavbarComponent } from './components/navbar/navbar.component';
// import { FooterComponent } from './components/footer/footer.component';

// @Component({
//   selector: 'app-root',
//   standalone: true,
//   imports: [RouterOutlet, NavbarComponent, FooterComponent],
//   template: `
//     <app-navbar></app-navbar>
//     <main>
//       <router-outlet></router-outlet>
//     </main>
//     <app-footer></app-footer>
//   `,
//   styles: [`
//     main {
//       min-height: calc(100vh - 200px); /* Adjust based on footer height */
//     }
//   `]
// })
// export class AppComponent {
//   title = 'LuxeDrive';
// }
import { Component } from '@angular/core';
import { Router, RouterOutlet, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { NavbarComponent } from './components/navbar/navbar.component';
import { FooterComponent } from './components/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, FooterComponent],
  template: `
    <app-navbar></app-navbar>
    <main>
      <router-outlet></router-outlet>
    </main>
    <app-footer></app-footer>
  `,
  styles: [`
    main {
      min-height: calc(100vh - 200px); /* Adjust based on footer height */
    }
  `]
})
export class AppComponent {
  title = 'LuxeDrive';

  constructor(private router: Router) {
    // Scroll to top on every navigation end
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
  }
}
