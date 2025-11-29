import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd, RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { NgIf, CommonModule } from '@angular/common';
import { filter } from 'rxjs/operators';
import { BackToTopComponent } from './components/back-to-top/back-to-top.component';
import { ClientService, Client } from './services/client.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    NgIf,
    CommonModule, 
    BackToTopComponent,
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  isHome = false;
  client?: Client;

  constructor(private router: Router, private clientService: ClientService) {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: any) => {
        const url = event.urlAfterRedirects.toLowerCase().trim();
        this.isHome = url === '/' || url === '/#' || url.endsWith('/home');
        console.log('🧭 Current URL:', url, '| isHome =', this.isHome);
      });
  }

  ngOnInit() {
    this.initializeClient();

    // 👂 listen for login/logout updates (triggered by LoginComponent)
    window.addEventListener('storage', () => {
      console.log('🔁 Detected storage update → refreshing client');
      this.initializeClient();
    });
  }

  private initializeClient() {
    // 🧩 Step 1: Restore user from localStorage (immediate UI)
    const storedUser = localStorage.getItem('user');
    if (storedUser && storedUser !== 'undefined') {
      this.client = JSON.parse(storedUser);
      console.log('🧩 Restored client from localStorage:', this.client);
    }

    // 🧩 Step 2: Validate token
    const token = localStorage.getItem('jwt');
    if (!token || token === 'undefined') {
      localStorage.removeItem('jwt');
      localStorage.removeItem('user');
      this.client = undefined;
      return;
    }

    // 🧩 Step 3: Confirm with backend (/api/clients/me)
    this.clientService.getCurrentClient().subscribe({
      next: (data: Client) => {
        this.client = data;
        console.log('✅ Verified client from backend:', data);
      },
      error: (err) => {
        console.warn('⚠️ Invalid or expired token:', err);
        localStorage.removeItem('jwt');
        localStorage.removeItem('user');
        this.client = undefined;
      }
    });
  }

  logout() {
    this.clientService.logout();
    this.client = undefined;
    localStorage.removeItem('user');
    this.router.navigate(['/home']);
  }
}
