import { Injectable } from '@angular/core';
import { CanActivate, Router, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthGuard implements CanActivate {

  constructor(private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    const token = localStorage.getItem('jwt');
    const userJson = localStorage.getItem('user');

    // 🚫 Not logged in → send to login with redirect query param
    if (!token) {
      this.router.navigate(['/login'], { queryParams: { redirect: state.url } });
      return false;
    }

    // 🔐 Check admin-only routes
    if (state.url.startsWith('/admin') && userJson) {
      const user = JSON.parse(userJson);
      if (!user.isAdmin) {
        alert('Access denied — Admins only');
        this.router.navigate(['/home']);
        return false;
      }
    }

    // ✅ Authenticated, allow access
    return true;
  }
}
