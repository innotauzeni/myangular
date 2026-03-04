import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '@app/services/auth.service';
import { MenuService } from '@app/services/menu.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="dashboard">
      <!-- Page Header -->
      <div class="page-header">
        <div class="row align-items-center">
          <div class="col">
            <h3 class="page-title">Dashboard</h3>
            <ul class="breadcrumb">
              <li class="breadcrumb-item"><a routerLink="/dashboard">Home</a></li>
              <li class="breadcrumb-item active">Dashboard</li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Stats Cards -->
      <div class="row">
        <div class="col-md-6 col-lg-3">
          <div class="stats-card">
            <div class="stats-icon bg-primary">
              <i class="feather-users"></i>
            </div>
            <div class="stats-content">
              <h4>1,245</h4>
              <p>Total Users</p>
            </div>
          </div>
        </div>
        
        <div class="col-md-6 col-lg-3">
          <div class="stats-card">
            <div class="stats-icon bg-success">
              <i class="feather-briefcase"></i>
            </div>
            <div class="stats-content">
              <h4>156</h4>
              <p>Companies</p>
            </div>
          </div>
        </div>
        
        <div class="col-md-6 col-lg-3">
          <div class="stats-card">
            <div class="stats-icon bg-warning">
              <i class="feather-file-text"></i>
            </div>
            <div class="stats-content">
              <h4>2,890</h4>
              <p>Total Transactions</p>
            </div>
          </div>
        </div>
        
        <div class="col-md-6 col-lg-3">
          <div class="stats-card">
            <div class="stats-icon bg-info">
              <i class="feather-dollar-sign"></i>
            </div>
            <div class="stats-content">
              <h4>$45,678</h4>
              <p>Revenue</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Welcome Card -->
      <div class="row">
        <div class="col-12">
          <div class="welcome-card">
            <div class="welcome-content">
              <h2>Welcome back, {{ userName() }}!</h2>
              <p>Here's what's happening with your business today.</p>
            </div>
            <div class="welcome-image">
              <img src="assets/images/welcome.png" alt="Welcome" onerror="this.style.display='none'" />
            </div>
          </div>
        </div>
      </div>

      <!-- Recent Activity -->
      <div class="row">
        <div class="col-lg-8">
          <div class="card">
            <div class="card-header">
              <h4>Recent Transactions</h4>
            </div>
            <div class="card-body">
              <div class="table-responsive">
                <table class="table">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Description</th>
                      <th>Amount</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>2024-01-15</td>
                      <td>Invoice #INV-001</td>
                      <td>$1,250.00</td>
                      <td><span class="badge bg-success">Completed</span></td>
                    </tr>
                    <tr>
                      <td>2024-01-14</td>
                      <td>Payment #PMT-002</td>
                      <td>$890.00</td>
                      <td><span class="badge bg-warning">Pending</span></td>
                    </tr>
                    <tr>
                      <td>2024-01-13</td>
                      <td>Invoice #INV-003</td>
                      <td>$2,100.00</td>
                      <td><span class="badge bg-success">Completed</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        <div class="col-lg-4">
          <div class="card">
            <div class="card-header">
              <h4>Quick Actions</h4>
            </div>
            <div class="card-body">
              <div class="quick-actions">
                <a routerLink="/dashboard/users" class="quick-action-item">
                  <div class="action-icon bg-primary">
                    <i class="feather-user-plus"></i>
                  </div>
                  <span>Add User</span>
                </a>
                <a routerLink="/dashboard/companies" class="quick-action-item">
                  <div class="action-icon bg-success">
                    <i class="feather-plus-circle"></i>
                  </div>
                  <span>Add Company</span>
                </a>
                <a routerLink="/dashboard/settings" class="quick-action-item">
                  <div class="action-icon bg-warning">
                    <i class="feather-settings"></i>
                  </div>
                  <span>Settings</span>
                </a>
                <a routerLink="/dashboard/modules" class="quick-action-item">
                  <div class="action-icon bg-info">
                    <i class="feather-grid"></i>
                  </div>
                  <span>Modules</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard {
      padding: 0;
    }

    .page-header {
      margin-bottom: 25px;
    }

    .page-title {
      margin: 0;
      font-size: 24px;
      font-weight: 600;
      color: #333;
    }

    .breadcrumb {
      display: flex;
      align-items: center;
      list-style: none;
      padding: 0;
      margin: 10px 0 0;
    }

    .breadcrumb-item {
      display: flex;
      align-items: center;
      font-size: 13px;
      color: #888;
    }

    .breadcrumb-item + .breadcrumb-item::before {
      content: '/';
      padding: 0 8px;
      color: #ccc;
    }

    .breadcrumb-item a {
      color: #4a90e2;
      text-decoration: none;
    }

    .breadcrumb-item a:hover {
      text-decoration: underline;
    }

    /* Stats Cards */
    .stats-card {
      background: #fff;
      border-radius: 16px;
      padding: 24px;
      display: flex;
      align-items: center;
      gap: 18px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
      margin-bottom: 24px;
      transition: all 0.3s ease;
      border: 1px solid rgba(0,0,0,0.05);
    }

    .stats-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 15px 40px rgba(0, 0, 0, 0.12);
    }

    .stats-icon {
      width: 65px;
      height: 65px;
      border-radius: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 26px;
      color: #fff;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    }

    .bg-primary { background: linear-gradient(135deg, #2196F3, #03A9F4) !important; }
    .bg-success { background: linear-gradient(135deg, #4CAF50, #8BC34A) !important; }
    .bg-warning { background: linear-gradient(135deg, #FF9800, #FFC107) !important; }
    .bg-info { background: linear-gradient(135deg, #00BCD4, #26C6DA) !important; }

    .stats-content h4 {
      margin: 0;
      font-size: 32px;
      font-weight: 700;
      background: linear-gradient(135deg, #333, #666);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .stats-content p {
      margin: 5px 0 0;
      font-size: 13px;
      color: #888;
    }

    /* Welcome Card */
    .welcome-card {
      background: linear-gradient(135deg, #2196F3 0%, #E91E63 50%, #FF5722 100%);
      border-radius: 16px;
      padding: 40px;
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 25px;
      box-shadow: 0 10px 30px rgba(33, 150, 243, 0.3);
    }

    .welcome-content h2 {
      margin: 0 0 10px;
      font-size: 28px;
      font-weight: 700;
      text-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    .welcome-content p {
      margin: 0;
      opacity: 0.95;
      font-size: 15px;
    }

    .welcome-image img {
      max-width: 200px;
    }

    /* Card */
    .card {
      border: none;
      border-radius: 16px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
      margin-bottom: 25px;
      overflow: hidden;
    }

    .card-header {
      background: linear-gradient(135deg, #fafafa, #f5f5f5);
      padding: 20px;
      border-bottom: 1px solid #f0f0f0;
    }

    .card-header h4 {
      margin: 0;
      font-size: 18px;
      font-weight: 600;
      color: #333;
    }

    .card-body {
      padding: 20px;
    }

    /* Table */
    .table {
      margin: 0;
    }

    .table thead th {
      padding: 12px 15px;
      font-size: 13px;
      font-weight: 600;
      color: #666;
      border-bottom: 1px solid #f0f0f0;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .table tbody td {
      padding: 15px;
      font-size: 14px;
      color: #333;
      border-bottom: 1px solid #f5f5f5;
    }

    .table tbody tr:hover {
      background: #fafafa;
    }

    .badge {
      padding: 6px 14px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 600;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }

    .bg-success {
      background: #f6ffed !important;
      color: #52c41a;
    }

    .bg-warning {
      background: #fffbe6 !important;
      color: #faad14;
    }

    /* Quick Actions */
    .quick-actions {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 15px;
    }

    .quick-action-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 24px;
      background: linear-gradient(135deg, #fafafa, #f0f0f0);
      border-radius: 16px;
      text-decoration: none;
      transition: all 0.3s ease;
      border: 1px solid rgba(0,0,0,0.03);
    }

    .quick-action-item:hover {
      background: linear-gradient(135deg, #fff, #f8f8f8);
      transform: translateY(-5px);
      box-shadow: 0 10px 30px rgba(0,0,0,0.1);
    }

    .action-icon {
      width: 56px;
      height: 56px;
      border-radius: 14px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #fff;
      font-size: 22px;
      margin-bottom: 12px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    }

    .quick-action-item span {
      font-size: 13px;
      font-weight: 500;
      color: #333;
    }

    /* Mobile Responsive */
    @media (max-width: 768px) {
      .welcome-card {
        flex-direction: column;
        text-align: center;
      }

      .welcome-image {
        margin-top: 20px;
      }

      .welcome-image img {
        max-width: 150px;
      }
    }
  `]
})
export class DashboardComponent implements OnInit {
  private authService = inject(AuthService);

  userName = this.authService.userFullName;

  ngOnInit(): void {
    // Dashboard initialization
  }
}
