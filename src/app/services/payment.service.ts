import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface CheckoutResponse {
  checkoutUrl: string;
}

@Injectable({
  providedIn: 'root'
})
export class PaymentService {

  private apiUrl = `${environment.apiUrl}/payments`;

  constructor(private http: HttpClient) {}

  /** 🔹 Create Stripe Checkout session */
  createCheckoutSession(clientId: number, packageKey: string): Observable<CheckoutResponse> {
    return this.http.post<CheckoutResponse>(
      `${this.apiUrl}/create-checkout-session`,
      { clientId, packageKey }
    );
  }

  /** 🔹 Confirm payment after redirect (Stripe success URL) */
  confirmPayment(sessionId: string): Observable<any> {
    return this.http.get<any>(
      `${this.apiUrl}/confirm`,
      { params: { session_id: sessionId } }
    );
  }
}
