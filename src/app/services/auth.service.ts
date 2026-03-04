import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap, catchError, of } from 'rxjs';
import { Router } from '@angular/router';
import { environment } from '@environments/environment';
import { User, LoginRequest, LoginResponse } from '@app/models/user.model';
import { ApiResponse } from '@app/models/api-response.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly apiUrl = `${environment.apiBaseUrl}/auth`;
  private readonly TOKEN_KEY = 'auth_token';
  private readonly USER_KEY = 'auth_user';

  // Signals for reactive state management
  private _currentUser = signal<User | null>(null);
  private _isAuthenticated = signal<boolean>(false);
  private _isLoading = signal<boolean>(false);

  // Public computed values
  readonly currentUser = this._currentUser.asReadonly();
  readonly isAuthenticated = this._isAuthenticated.asReadonly();
  readonly isLoading = this._isLoading.asReadonly();

  readonly userFullName = computed(() => {
    const user = this._currentUser();
    return user && user.fullName ? user.fullName.toUpperCase() : '';
  });

  readonly userRole = computed(() => {
    const user = this._currentUser();
    return user && user.roles && user.roles.length > 0 ? user.roles[0] : '';
  });

  constructor(private http: HttpClient) {
    this.loadStoredAuth();
  }

  /**
   * Load authentication data from localStorage
   */
  private loadStoredAuth(): void {
    const token = localStorage.getItem(this.TOKEN_KEY);
    const userJson = localStorage.getItem(this.USER_KEY);

    if (token && userJson) {
      try {
        const user = JSON.parse(userJson) as User;
        // Ensure user has required fields with defaults
        const validUser: User = {
          id: user.id || '',
          email: user.email || '',
          fullName: user.fullName || user.firstName || user.email || 'User',
          firstName: user.firstName || user.fullName || 'User',
          lastName: user.lastName || '',
          roles: user.roles || [],
          permissions: user.permissions || []
        };
        this._currentUser.set(validUser);
        this._isAuthenticated.set(true);
      } catch (e) {
        console.error('Error loading stored auth:', e);
        this.clearAuth();
      }
    }
  }

  /**
   * Login user
   */
  login(credentials: LoginRequest): Observable<ApiResponse<{ token: string; user: User }>> {
    this._isLoading.set(true);
    
    return this.http.post<ApiResponse<{ token: string; user: User }>>(`${this.apiUrl}/login`, credentials).pipe(
      tap(response => {
        console.log('Login response:', response);
        this._isLoading.set(false);
        if (response.isSuccess && response.data) {
          console.log('Setting auth with token:', response.data.token);
          console.log('Setting auth with user:', response.data.user);
          this.setAuth(response.data.token, response.data.user);
          console.log('Auth state after login:', this._isAuthenticated());
        } else {
          console.error('Login failed:', response.message);
        }
      }),
      catchError(error => {
        this._isLoading.set(false);
        console.error('Login error:', error);
        return of({ isSuccess: false, message: 'Login failed' } as ApiResponse<{ token: string; user: User }>);
      })
    );
  }

  /**
   * Logout user
   */
  logout(): void {
    this.http.post(`${this.apiUrl}/logout`, {}).pipe(
      catchError(error => {
        console.error('Logout error:', error);
        return of(null);
      })
    ).subscribe(() => {
      this.clearAuth();
    });
  }

  /**
   * Get current user info
   */
  fetchCurrentUser(): Observable<ApiResponse<User>> {
    return this.http.get<ApiResponse<User>>(`${this.apiUrl}/me`).pipe(
      tap(response => {
        if (response.isSuccess && response.data) {
          this._currentUser.set(response.data);
          localStorage.setItem(this.USER_KEY, JSON.stringify(response.data));
        }
      }),
      catchError(error => {
        console.error('Fetch user error:', error);
        return of({ isSuccess: false } as ApiResponse<User>);
      })
    );
  }

  /**
   * Set authentication data
   */
  private setAuth(token: string, user: User): void {
    // Ensure user has required fields with defaults
    const validUser: User = {
      id: user.id || '',
      email: user.email || '',
      fullName: user.fullName || user.firstName || user.email || 'User',
      firstName: user.firstName || user.fullName || 'User',
      lastName: user.lastName || '',
      roles: user.roles || [],
      permissions: user.permissions || []
    };
    
    localStorage.setItem(this.TOKEN_KEY, token);
    localStorage.setItem(this.USER_KEY, JSON.stringify(validUser));
    this._currentUser.set(validUser);
    this._isAuthenticated.set(true);
  }

  /**
   * Clear authentication data
   */
  private clearAuth(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
    this._currentUser.set(null);
    this._isAuthenticated.set(false);
  }

  /**
   * Get stored token
   */
  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  /**
   * Check if user is logged in
   */
  isLoggedIn(): boolean {
    return this._isAuthenticated();
  }
}
