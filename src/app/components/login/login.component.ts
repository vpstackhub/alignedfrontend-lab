import { Component, OnInit } from '@angular/core';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ClientService } from '../../services/client.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  email = '';
  password = '';
  rememberEmail = false;   // ⭐ NEW FIELD

  constructor(
    private clientService: ClientService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const token = localStorage.getItem('jwt');
    const userJson = localStorage.getItem('user');

    // ⭐ Auto-login if already authenticated
    if (token && userJson) {
      const user = JSON.parse(userJson);

      if (user.isAdmin) {
        this.router.navigate(['/admin']);
      } else {
        this.router.navigate(['/client-dashboard']);
      }
    }

    // ⭐ Restore saved email + checkbox state
    const savedEmail = localStorage.getItem('savedEmail');
    const savedRemember = localStorage.getItem('rememberEmail');

    if (savedEmail) {
      this.email = savedEmail;
    }

    if (savedRemember === 'true') {
      this.rememberEmail = true;
    }
  }

  onLogin(): void {
    if (!this.email || !this.password) {
      alert('Please fill in both email and password.');
      return;
    }

    this.clientService.login({ email: this.email, password: this.password }).subscribe({
      next: (response) => {

        // ⭐ SAVE or CLEAR email based on checkbox
        if (this.rememberEmail) {
          localStorage.setItem('savedEmail', this.email);
          localStorage.setItem('rememberEmail', 'true');
        } else {
          localStorage.removeItem('savedEmail');
          localStorage.removeItem('rememberEmail');
        }

        const token = response.token;
        localStorage.setItem('jwt', token);

        this.clientService.getCurrentClient().subscribe({
          next: (client) => {
            localStorage.setItem('user', JSON.stringify(client));
            console.log('✅ Saved user after login:', client);

            // Notify AppComponent to refresh its header
            window.dispatchEvent(new Event('storage'));

            const redirect = this.route.snapshot.queryParams['redirect'];

            if (client.isAdmin) {
              this.router.navigate(['/admin']);
            }
            else if (redirect) {
              this.router.navigateByUrl(redirect);
            }
            else {
              this.router.navigate(['/client-dashboard']);
            }
          },

          error: (err) => {
            console.error('Error fetching client info:', err);
            alert('Login succeeded but could not load profile.');
            this.router.navigate(['/home']);
          }
        });
      },

      error: (err) => {
        console.error('Login failed:', err);
        alert('Invalid email or password.');
      }
    });
  }
}
