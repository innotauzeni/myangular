import { Component, inject, output, signal, AfterViewInit, ElementRef, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '@app/services/auth.service';
import { MenuService } from '@app/services/menu.service';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <!-- Topbar -->
    <header class="header top-header">
      <div class="container-fluid">
        <div class="row align-items-center">
          <div class="col-auto">
            <div class="header-toggle d-lg-none" (click)="toggleSidebar.emit()">
              <i class="feather-menu"></i>
            </div>
          </div>
          
          <div class="col">
            <div class="top-nav">
              <!-- Search (optional) -->
              <div class="search-wrapper">
                <div class="search-input">
                  <i class="feather-search"></i>
                  <input type="text" placeholder="Search..." />
                </div>
              </div>
            </div>
          </div>
          
          <div class="col-auto">
            <ul class="nav header-navbar-rht">
              <!-- Notifications -->
              <li class="nav-item dropdown">
                <a class="nav-link dropdown-toggle" 
                   href="javascript:void(0)" 
                   data-bs-toggle="dropdown"
                   aria-expanded="false">
                  <i class="feather-bell"></i>
                  <span class="badge badge-pill">3</span>
                </a>
                <div class="dropdown-menu dropdown-menu-end notifications-dropdown">
                  <div class="notifications-header">
                    <h4>Notifications</h4>
                  </div>
                  <div class="notifications-body">
                    <div class="notifications-item">
                      <div class="notifications-icon">
                        <i class="feather-info"></i>
                      </div>
                      <div class="notifications-content">
                        <p>Welcome to Darasys Dashboard</p>
                        <span class="time">Just now</span>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
              
              <!-- User Menu -->
              <li class="nav-item dropdown">
                <a class="nav-link dropdown-toggle" 
                   href="javascript:void(0)" 
                   data-bs-toggle="dropdown"
                   aria-expanded="false">
                  <div class="user-img">
                    <div class="user-avatar">
                      {{ getInitials() }}
                    </div>
                    <div class="user-info d-none d-md-block">
                      <span class="user-name">{{ userFullName() }}</span>
                      <span class="user-role">{{ userRole() }}</span>
                    </div>
                  </div>
                </a>
                <div class="dropdown-menu dropdown-menu-end user-dropdown">
                  <div class="dropdown-header">
                    <h4>{{ userFullName() }}</h4>
                    <p>{{ userRole() }}</p>
                  </div>
                  <div class="dropdown-body">
                    <a class="dropdown-item" routerLink="/profile">
                      <i class="feather-user"></i> Profile
                    </a>
                    <a class="dropdown-item" routerLink="/settings">
                      <i class="feather-settings"></i> Settings
                    </a>
                  </div>
                  <div class="dropdown-footer">
                    <a class="dropdown-item" href="javascript:void(0)" (click)="logout()">
                      <i class="feather-log-out"></i> Logout
                    </a>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </header>
  `,
  styles: [`
    /* Topbar Styles */
    .header {
      position: fixed;
      top: 0;
      right: 0;
      left: 260px;
      height: 70px;
      background: #fff;
      border-bottom: 1px solid #e5e5e5;
      z-index: 999;
      transition: all 0.3s ease;
    }

    .header-toggle {
      width: 40px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      color: #333;
      font-size: 20px;
      border-radius: 8px;
      transition: all 0.2s ease;
    }

    .header-toggle:hover {
      background: #f5f5f5;
    }

    .top-nav {
      display: flex;
      align-items: center;
    }

    .search-wrapper {
      max-width: 300px;
    }

    .search-input {
      position: relative;
      display: flex;
      align-items: center;
    }

    .search-input i {
      position: absolute;
      left: 12px;
      color: #888;
      font-size: 16px;
    }

    .search-input input {
      width: 100%;
      padding: 10px 12px 10px 40px;
      border: 1px solid #e5e5e5;
      border-radius: 8px;
      font-size: 14px;
      outline: none;
      transition: all 0.2s ease;
    }

    .search-input input:focus {
      border-color: #4a90e2;
      box-shadow: 0 0 0 3px rgba(74, 144, 226, 0.1);
    }

    /* Header Nav */
    .header-navbar-rht {
      display: flex;
      align-items: center;
      list-style: none;
      margin: 0;
      padding: 0;
      gap: 15px;
    }

    .header-navbar-rht .nav-item {
      position: relative;
    }

    .header-navbar-rht .nav-link {
      display: flex;
      align-items: center;
      padding: 8px 12px;
      color: #333;
      font-size: 18px;
      text-decoration: none;
      border-radius: 8px;
      transition: all 0.2s ease;
    }

    .header-navbar-rht .nav-link:hover {
      background: #f5f5f5;
    }

    .header-navbar-rht .nav-link i {
      position: relative;
    }

    .header-navbar-rht .badge {
      position: absolute;
      top: 2px;
      right: 2px;
      min-width: 18px;
      height: 18px;
      padding: 0 5px;
      font-size: 10px;
      font-weight: 600;
      border-radius: 50%;
      background: #ff4d4f;
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    /* User Profile */
    .user-img {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .user-avatar {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: linear-gradient(135deg, #4a90e2, #7b68ee);
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 14px;
      font-weight: 600;
    }

    .user-info {
      display: flex;
      flex-direction: column;
    }

    .user-name {
      font-size: 14px;
      font-weight: 600;
      color: #333;
    }

    .user-role {
      font-size: 12px;
      color: #888;
    }

    /* Dropdown Menus */
    .dropdown {
      position: relative;
    }

    .notifications-dropdown,
    .user-dropdown {
      position: absolute;
      top: 100%;
      right: 0;
      min-width: 320px;
      background: #fff;
      border: 1px solid #e5e5e5;
      border-radius: 12px;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
      margin-top: 10px;
      display: none;
      z-index: 1000;
    }

    .dropdown.show .notifications-dropdown,
    .dropdown.show .user-dropdown {
      display: block;
    }

    .notifications-header,
    .dropdown-header {
      padding: 15px 20px;
      border-bottom: 1px solid #f0f0f0;
    }

    .notifications-header h4,
    .dropdown-header h4 {
      margin: 0;
      font-size: 16px;
      font-weight: 600;
      color: #333;
    }

    .dropdown-header p {
      margin: 5px 0 0;
      font-size: 13px;
      color: #888;
    }

    .notifications-body {
      max-height: 300px;
      overflow-y: auto;
    }

    .notifications-item {
      display: flex;
      align-items: flex-start;
      padding: 15px 20px;
      border-bottom: 1px solid #f0f0f0;
    }

    .notifications-item:last-child {
      border-bottom: none;
    }

    .notifications-icon {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      background: #e8f4ff;
      color: #4a90e2;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-right: 12px;
    }

    .notifications-content p {
      margin: 0;
      font-size: 14px;
      color: #333;
    }

    .notifications-content .time {
      font-size: 12px;
      color: #888;
    }

    .dropdown-body {
      padding: 10px 0;
    }

    .dropdown-body .dropdown-item {
      display: flex;
      align-items: center;
      padding: 10px 20px;
      color: #333;
      font-size: 14px;
      text-decoration: none;
      transition: all 0.2s ease;
    }

    .dropdown-body .dropdown-item:hover {
      background: #f5f5f5;
    }

    .dropdown-body .dropdown-item i {
      margin-right: 10px;
      font-size: 16px;
    }

    .dropdown-footer {
      padding: 15px 20px;
      border-top: 1px solid #f0f0f0;
    }

    .dropdown-footer .dropdown-item {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 10px;
      color: #ff4d4f;
      font-size: 14px;
      font-weight: 500;
      text-decoration: none;
      border-radius: 8px;
      transition: all 0.2s ease;
    }

    .dropdown-footer .dropdown-item:hover {
      background: #fff1f0;
    }

    .dropdown-footer .dropdown-item i {
      margin-right: 8px;
    }

    /* Mobile Responsive */
    @media (max-width: 991px) {
      .header {
        left: 0;
      }

      .user-info {
        display: none;
      }
    }

    @media (max-width: 576px) {
      .search-wrapper {
        display: none;
      }
    }
  `]
})
export class TopbarComponent implements AfterViewInit, OnDestroy {
  private authService = inject(AuthService);
  private menuService = inject(MenuService);
  private router = inject(Router);
  private elementRef = inject(ElementRef);
  private clickListener?: (e: Event) => void;

  toggleSidebar = output<void>();

  userFullName = this.authService.userFullName;
  userRole = this.authService.userRole;

  ngAfterViewInit(): void {
    // Initialize dropdown functionality
    setTimeout(() => this.initializeDropdowns(), 100);
  }

  ngOnDestroy(): void {
    // Clean up event listeners
    if (this.clickListener) {
      document.removeEventListener('click', this.clickListener);
    }
  }

  private initializeDropdowns(): void {
    const dropdowns = this.elementRef.nativeElement.querySelectorAll('[data-bs-toggle="dropdown"]');
    
    dropdowns.forEach((dropdown: HTMLElement) => {
      dropdown.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        
        const parent = dropdown.closest('.dropdown');
        if (!parent) return;
        
        const isCurrentlyOpen = parent.classList.contains('show');
        
        // Close all other dropdowns
        document.querySelectorAll('.dropdown.show').forEach(d => {
          d.classList.remove('show');
        });
        
        // Toggle current dropdown
        if (!isCurrentlyOpen) {
          parent.classList.add('show');
        }
      });
    });

    // Close dropdowns when clicking outside
    this.clickListener = (e: Event) => {
      const target = e.target as HTMLElement;
      if (!target.closest('.dropdown')) {
        document.querySelectorAll('.dropdown.show').forEach(dropdown => {
          dropdown.classList.remove('show');
        });
      }
    };
    document.addEventListener('click', this.clickListener);
  }

  getInitials(): string {
    const fullName = this.userFullName();
    if (!fullName) return '?';
    const names = fullName.split(' ');
    if (names.length >= 2) {
      return (names[0][0] + names[1][0]).toUpperCase();
    }
    return names[0].substring(0, 2).toUpperCase();
  }

  logout(): void {
    this.menuService.clearMenuData();
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
