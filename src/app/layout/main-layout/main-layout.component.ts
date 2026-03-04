import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from '@app/components/sidebar/sidebar.component';
import { TopbarComponent } from '@app/components/topbar/topbar.component';
import { AuthService } from '@app/services/auth.service';
import { MenuService } from '@app/services/menu.service';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, SidebarComponent, TopbarComponent],
  template: `
    <div class="main-wrapper">
      <!-- Sidebar -->
      <app-sidebar></app-sidebar>
      
      <!-- Main Content -->
      <div class="main-content">
        <!-- Topbar -->
        <app-topbar (toggleSidebar)="onToggleSidebar()"></app-topbar>
        
        <!-- Page Content -->
        <main class="page-content">
          <div class="container-fluid">
            <router-outlet></router-outlet>
          </div>
        </main>
      </div>
    </div>
  `,
  styles: [`
    .main-wrapper {
      min-height: 100vh;
      background: #f5f5f5;
    }

    .main-content {
      margin-left: 260px;
      min-height: 100vh;
      transition: margin-left 0.3s ease;
    }

    .page-content {
      padding: 90px 25px 25px;
      min-height: calc(100vh - 70px);
    }

    /* Mobile Responsive */
    @media (max-width: 991px) {
      .main-content {
        margin-left: 0;
      }

      .page-content {
        padding: 90px 15px 15px;
      }
    }

    /* Animation for page transitions */
    router-outlet + * {
      animation: fadeIn 0.3s ease;
    }

    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateY(10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `]
})
export class MainLayoutComponent implements OnInit {
  private authService = inject(AuthService);
  private menuService = inject(MenuService);

  ngOnInit(): void {
    // Connect menu service with auth service for permission filtering
    this.menuService.setAuthService(this.authService);
    
    // Fetch current user if authenticated
    if (this.authService.isLoggedIn()) {
      this.authService.fetchCurrentUser().subscribe();
    }
    console.log('Main layout initialized, fetching current user');
  }

  onToggleSidebar(): void {
    // Toggle sidebar functionality handled by sidebar component
    const sidebar = document.getElementById('sidebar');
    if (sidebar) {
      sidebar.classList.toggle('open');
      
      const overlay = document.querySelector('.sidebar-overlay');
      if (overlay) {
        overlay.classList.toggle('show');
      }
    }
  }
}
