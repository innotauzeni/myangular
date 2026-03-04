import { Injectable, inject } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Router } from '@angular/router';
import { AuthService } from '@app/services/auth.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  private authService = inject(AuthService);
  private router = inject(Router);

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const token = this.authService.getToken();

    if (token) {
      request = request.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });
    }

    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        if (error.status === 401) {
          // Only logout if it's an auth-related endpoint
          // For other endpoints, just pass the error through
          const url = request.url.toLowerCase();
          if (url.includes('/auth/me') || url.includes('/auth/logout')) {
            // Clear auth and redirect to login
            localStorage.removeItem('auth_token');
            localStorage.removeItem('auth_user');
            this.router.navigate(['/login']);
          }
        }
        return throwError(() => error);
      })
    );
  }
}
