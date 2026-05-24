import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Checks the reactive authorization state flag
  if (authService.isAuthenticated()) {
    return true;
  }

  // Intercepts unauthorized routing and forces fallback to login path
  router.navigate(['/auth/login'], { queryParams: { returnUrl: state.url } });
  return false;
};