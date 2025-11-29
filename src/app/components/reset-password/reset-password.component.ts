import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.css']
})
export class ResetPasswordComponent {

  password = '';
  confirmPassword = '';
  token = '';

  message = '';
  error = '';

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit() {
    // Read ?token= from URL
    this.token = this.route.snapshot.queryParamMap.get('token') || '';

    if (!this.token) {
      this.error = 'Invalid or missing reset token.';
    }
  }

  onSubmit() {
    this.error = '';
    this.message = '';

    if (this.password !== this.confirmPassword) {
      this.error = 'Passwords do not match.';
      return;
    }

    if (!this.password || !this.confirmPassword) {
      this.error = 'Please fill out both fields.';
      return;
    }

    this.http.post(
    `${environment.apiUrl}/auth/reset-password`,
    {
      token: this.token,
      newPassword: this.password
    },
    { responseType: 'text' } 
  )
  .subscribe({
    next: () => {
      this.message = 'Password successfully reset! Redirecting...';
      setTimeout(() => this.router.navigate(['/login']), 2000);
    },
    error: () => {
      this.error = 'Unable to reset password.';
    }
  });
  }
}
