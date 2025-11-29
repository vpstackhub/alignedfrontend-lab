import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ClientService } from '../../services/client.service';
import { PaymentService } from '../../services/payment.service';
import { PackageDefinitionService } from '../../services/package-definition.service';

@Component({
  selector: 'app-session',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './session.component.html',
  styleUrls: ['./session.component.css']
})
export class SessionComponent implements OnInit {
  packageKey!: string;
  packageInfo: any = null;
  
  balance: any;
  loading = true;
  loadingPayment = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private clientService: ClientService,
    private paymentService: PaymentService,
    private packageDefinitions: PackageDefinitionService
  ) {}

  ngOnInit(): void {
    // 🔍 Read packageKey from query params
    this.packageKey = this.route.snapshot.queryParamMap.get('packageKey') || '';

    console.log("📦 packageKey:", this.packageKey);

    // Load package details from frontend service
    this.packageInfo = this.packageDefinitions.getPackage(this.packageKey);
    console.log("📦 packageInfo:", this.packageInfo);

    // If no valid packageKey → redirect back
    if (!this.packageInfo) {
      console.warn("❌ Invalid packageKey — redirecting");
      this.router.navigate(['/pricing']);
      return;
    }

    // Load client balance
    const userJson = localStorage.getItem('user');
    if (userJson) {
      const user = JSON.parse(userJson);

      this.clientService.getClientBalance(user.id).subscribe({
        next: (data) => {
          this.balance = data;

          if (this.balance) {
            // Calculate days since purchase
            const purchase = new Date(this.balance.purchaseDate);
            const expiry = new Date(this.balance.expiryDate);
            const now = new Date();

            const diffSince = now.getTime() - purchase.getTime();
            this.balance.daysSincePurchase = Math.floor(diffSince / (1000 * 60 * 60 * 24));

            const diffUntil = expiry.getTime() - now.getTime();
            this.balance.daysUntilExpiry = Math.ceil(diffUntil / (1000 * 60 * 60 * 24));

            // Compute remaining $ based on backend session price
            this.balance.balanceLeft =
              this.balance.remainingSessions * this.balance.pricePerSession;
          }

          this.loading = false;
        },
        error: () => {
          this.balance = null;
          this.loading = false;
        }
      });
    }
  }

  // 🟢 Proceed to Stripe Checkout
  proceedToPayment() {
    const userJson = localStorage.getItem('user');
    if (!userJson) return;

    const user = JSON.parse(userJson);
    this.loadingPayment = true;

    this.paymentService.createCheckoutSession(user.id, this.packageKey).subscribe({
      next: (res) => {
        window.location.href = res.checkoutUrl; // Redirect to Stripe
      },
      error: (err) => {
        console.error("❌ Payment error:", err);
        this.loadingPayment = false;
      }
    });
  }
}
