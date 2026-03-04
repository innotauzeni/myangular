import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '@app/services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  console.log('Auth guard checking...', {
    isLoggedIn: authService.isLoggedIn(),
    currentUser: authService.currentUser(),
    token: authService.getToken(),
    url: state.url
  });

  if (authService.isLoggedIn()) {
    console.log('Auth guard: User is authenticated, allowing access');
    return true;
  }

  console.log('Auth guard: User is NOT authenticated, redirecting to login');
  // Redirect to login page
  router.navigate(['/login'], { 
    queryParams: { returnUrl: state.url } 
  });
  return false;
};
