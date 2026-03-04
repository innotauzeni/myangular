import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService } from '@app/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="login-wrapper">
      <div class="login-container">
        <div class="login-header">
          <div class="logo">
            <img src="assets/images/logo.png" alt="Logo" onerror="this.style.display='none'" />
            <h1>DARASYS</h1>
          </div>
          <p>Sign in to your account</p>
        </div>

        <div class="login-body">
          <form (ngSubmit)="onSubmit()">
            @if (error()) {
              <div class="alert alert-danger">
                <i class="feather-alert-circle"></i>
                {{ error() }}
              </div>
            }

            <div class="form-group">
              <label for="username">Username</label>
              <div class="input-group">
                <span class="input-group-icon">
                  <i class="feather-user"></i>
                </span>
                <input 
                  type="text" 
                  id="username"
                  [(ngModel)]="username" 
                  name="username"
                  placeholder="Enter your username"
                  required
                  autocomplete="username"
                />
              </div>
            </div>

            <div class="form-group">
              <label for="password">Password</label>
              <div class="input-group">
                <span class="input-group-icon">
                  <i class="feather-lock"></i>
                </span>
                <input 
                  [type]="showPassword() ? 'text' : 'password'" 
                  id="password"
                  [(ngModel)]="password" 
                  name="password"
                  placeholder="Enter your password"
                  required
                  autocomplete="current-password"
                />
                <button 
                  type="button" 
                  class="password-toggle"
                  (click)="showPassword.set(!showPassword())">
                  <i [class]="showPassword() ? 'feather-eye-off' : 'feather-eye'"></i>
                </button>
              </div>
            </div>

            <div class="form-group remember-forgot">
              <div class="remember-me">
                <input 
                  type="checkbox" 
                  id="rememberMe"
                  [(ngModel)]="rememberMe" 
                  name="rememberMe"
                />
                <label for="rememberMe">Remember me</label>
              </div>
              <a routerLink="/forgot-password" class="forgot-link">Forgot password?</a>
            </div>

            <button 
              type="submit" 
              class="btn btn-primary btn-block"
              [disabled]="isLoading()">
              @if (isLoading()) {
                <span class="spinner"></span>
                Signing in...
              } @else {
                Sign In
              }
            </button>
          </form>
        </div>

        <div class="login-footer">
          <p>&copy; 2024 Darasys. All rights reserved.</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .login-wrapper {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #1e1e1e 0%, #2d2d2d 100%);
      padding: 20px;
    }

    .login-container {
      width: 100%;
      max-width: 420px;
      background: #fff;
      border-radius: 16px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
      overflow: hidden;
    }

    .login-header {
      padding: 40px 40px 30px;
      text-align: center;
      background: linear-gradient(135deg, #4a90e2 0%, #7b68ee 100%);
      color: #fff;
    }

    .logo {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      margin-bottom: 15px;
    }

    .logo img {
      height: 40px;
    }

    .logo h1 {
      margin: 0;
      font-size: 24px;
      font-weight: 700;
      letter-spacing: 2px;
    }

    .login-header p {
      margin: 0;
      opacity: 0.9;
      font-size: 14px;
    }

    .login-body {
      padding: 40px;
    }

    .alert {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 12px 15px;
      border-radius: 8px;
      margin-bottom: 20px;
      font-size: 14px;
    }

    .alert-danger {
      background: #fff1f0;
      color: #ff4d4f;
      border: 1px solid #ffccc7;
    }

    .form-group {
      margin-bottom: 20px;
    }

    .form-group label {
      display: block;
      margin-bottom: 8px;
      font-size: 14px;
      font-weight: 500;
      color: #333;
    }

    .input-group {
      position: relative;
      display: flex;
      align-items: center;
    }

    .input-group-icon {
      position: absolute;
      left: 15px;
      color: #888;
      font-size: 18px;
      z-index: 1;
    }

    .input-group input {
      width: 100%;
      padding: 12px 45px;
      border: 1px solid #e5e5e5;
      border-radius: 8px;
      font-size: 14px;
      outline: none;
      transition: all 0.2s ease;
    }

    .input-group input:focus {
      border-color: #4a90e2;
      box-shadow: 0 0 0 3px rgba(74, 144, 226, 0.1);
    }

    .password-toggle {
      position: absolute;
      right: 15px;
      background: none;
      border: none;
      color: #888;
      cursor: pointer;
      padding: 0;
      font-size: 18px;
    }

    .password-toggle:hover {
      color: #333;
    }

    .remember-forgot {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .remember-me {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .remember-me input[type="checkbox"] {
      width: 16px;
      height: 16px;
      cursor: pointer;
    }

    .remember-me label {
      margin: 0;
      font-size: 13px;
      color: #666;
      cursor: pointer;
    }

    .forgot-link {
      font-size: 13px;
      color: #4a90e2;
      text-decoration: none;
    }

    .forgot-link:hover {
      text-decoration: underline;
    }

    .btn {
      padding: 14px 24px;
      border: none;
      border-radius: 8px;
      font-size: 15px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .btn-primary {
      width: 100%;
      background: linear-gradient(135deg, #4a90e2 0%, #7b68ee 100%);
      color: #fff;
    }

    .btn-primary:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(74, 144, 226, 0.3);
    }

    .btn-primary:disabled {
      opacity: 0.7;
      cursor: not-allowed;
    }

    .spinner {
      display: inline-block;
      width: 16px;
      height: 16px;
      border: 2px solid #fff;
      border-top-color: transparent;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
      margin-right: 8px;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    .login-footer {
      padding: 20px;
      text-align: center;
      background: #f9f9f9;
      border-top: 1px solid #f0f0f0;
    }

    .login-footer p {
      margin: 0;
      font-size: 12px;
      color: #888;
    }

    /* Mobile Responsive */
    @media (max-width: 480px) {
      .login-header {
        padding: 30px 25px 25px;
      }

      .login-body {
        padding: 25px;
      }
    }
  `]
})
export class LoginComponent {
  private authService = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  username = '';
  password = '';
  rememberMe = false;
  
  isLoading = signal(false);
  error = signal('');
  showPassword = signal(false);

  onSubmit(): void {
    if (!this.username || !this.password) {
      this.error.set('Please enter username and password');
      return;
    }

    this.isLoading.set(true);
    this.error.set('');

    console.log('Attempting login...');
    this.authService.login({
      username: this.username,
      password: this.password,
      rememberMe: this.rememberMe
    }).subscribe({
      next: (response) => {
        console.log('Login component received response:', response);
        this.isLoading.set(false);
        if (response.isSuccess) {
          console.log('Login successful, checking auth state...');
          console.log('Is logged in:', this.authService.isLoggedIn());
          console.log('Current user:', this.authService.currentUser());
          
          const returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/dashboard';
          console.log('Navigating to:', returnUrl);
          this.router.navigateByUrl(returnUrl);
        } else {
          console.error('Login failed with message:', response.message);
          this.error.set(response.message || 'Login failed. Please try again.');
        }
      },
      error: (err) => {
        console.error('Login error:', err);
        this.isLoading.set(false);
        this.error.set('An error occurred. Please try again.');
      }
    });
  }
}
