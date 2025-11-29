import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { BackToTopComponent } from '../back-to-top/back-to-top.component';

@Component({
  selector: 'app-pricing',
  standalone: true,
  templateUrl: './pricing.component.html',
  imports: [BackToTopComponent],
  styleUrls: ['./pricing.component.css']
})
export class PricingComponent {

  constructor(private router: Router) {}

  selectPackage(packageKey: string) {
    const user = localStorage.getItem('user');

    if (!user) {
      // 🔐 If user is not logged in → go to login
      this.router.navigate(['/login'], {
        queryParams: { redirect: `/session?packageKey=${packageKey}` }
      });
    } else {
      // ✅ If logged in → go directly to session with packageKey
      this.router.navigate(['/session'], {
        queryParams: { packageKey }
      });
    }
  }
}
