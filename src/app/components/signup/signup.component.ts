import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ClientService, Client } from '../../services/client.service';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [FormsModule, RouterLink],  // ✅ Add RouterLink here
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent {
  fullName = '';
  email = '';
  password = '';

  constructor(private clientService: ClientService, private router: Router) {}

  onSignup(): void {
    if (!this.fullName || !this.email || !this.password) {
      alert('Please fill in all fields.');
      return;
    }

    const newClient: Client = {
      fullName: this.fullName,
      email: this.email,
      password: this.password,
      isAdmin: false // Default to non-admin     
    };

    this.clientService.register(newClient).subscribe({
      next: () => {
        alert('Registration successful! Please log in.');
        this.router.navigate(['/login']);
      },
      error: (err) => {
        console.error('Registration failed:', err);
        alert('Something went wrong. Try again later.');
      }
    });
  }
}
