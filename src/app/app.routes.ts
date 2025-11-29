import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { AboutComponent } from './components/about/about.component';
import { PricingComponent } from './components/pricing/pricing.component';
import { GalleryComponent } from './components/gallery/gallery.component';
import { ContactComponent } from './components/contact/contact.component';
import { LoginComponent } from './components/login/login.component';
import { SignupComponent } from './components/signup/signup.component';
import { AuthGuard } from './guards/auth.guard';
import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard.component';
import { SessionComponent } from './components/session/session.component';
import { ClientDashboardComponent } from './components/client-dashboard/client-dashboard.component';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  { path: 'pricing', component: PricingComponent },
  { path: 'gallery', component: GalleryComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },

  {
    path: 'payment-success',
    loadComponent: () =>
      import('./payment-success/payment-success.component')
        .then(m => m.PaymentSuccessComponent)
  },

  {
    path: 'payment-failed',
    loadComponent: () =>
      import('./components/payment-failed/payment-failed.component')
        .then(m => m.PaymentFailedComponent)
  },

  // 🧘 Sessions (protected, now without :id)
  { path: 'session', component: SessionComponent, canActivate: [AuthGuard] },
  { path: 'client-dashboard', component: ClientDashboardComponent, canActivate: [AuthGuard] },

  // 👑 Admin area
  { path: 'admin', component: AdminDashboardComponent, canActivate: [AuthGuard] },

  // Forgot/reset password
  {
    path: 'forgot-password',
    loadComponent: () =>
      import('./components/forgot-password/forgot-password.component')
        .then(m => m.ForgotPasswordComponent)
  },
  {
    path: 'reset-password',
    loadComponent: () =>
      import('./components/reset-password/reset-password.component')
        .then(m => m.ResetPasswordComponent)
  },
];
