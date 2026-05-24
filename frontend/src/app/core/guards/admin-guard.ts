import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth';

export const adminGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Verifies user is signed in and possesses the validated Admin role flag
  if (authService.isAuthenticated() && authService.getUserRole() === 'Admin') {
    return true;
  }

  // Restricts non-admin accounts and routes them back to the student hub
  router.navigate(['/student/dashboard']);
  return false;
};