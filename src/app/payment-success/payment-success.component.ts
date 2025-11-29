import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-payment-success',
  standalone: true,
  templateUrl: './payment-success.component.html',
  styleUrls: ['./payment-success.component.css']
})
export class PaymentSuccessComponent implements OnInit {

  message = 'Processing payment...';

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit() {
    const sessionId = this.route.snapshot.queryParamMap.get('session_id');

    if (!sessionId) {
      this.message = 'No session ID found.';
      return;
    }

    this.http.get(`${environment.apiUrl}/payments/confirm?session_id=${sessionId}`)
      .subscribe({
        next: () => {
          this.message = 'Payment successful! 🎉';

          // Redirect after 2 seconds
          setTimeout(() => this.router.navigate(['/client-dashboard']), 2000);
        },
        error: () => {
          this.message = 'Error confirming payment.';
        }
      });
  }
}
