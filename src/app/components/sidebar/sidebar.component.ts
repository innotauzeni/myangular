import { Component, OnInit, OnDestroy, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MenuService } from '@app/services/menu.service';
import { SystemModule } from '@app/models/system-module.model';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <!-- Sidebar -->
    <aside class="sidebar" id="sidebar" [class.open]="isOpen()">
      <div class="sidebar-inner slimscroll">
        <div id="sidebar-menu" class="sidebar-menu">
          <ul class="nav flex-column">
            <li class="menu-title">
              <span>
                <i class="feather-grid"></i> 
                {{ appName() }}
              </span>
            </li>
            
            @if (filteredModules().length > 0) {
              @for (module of filteredModules(); track module.id) {
                <li class="nav-item submenu" [class.active]="isModuleActive(module)">
                  <a class="nav-link" 
                     href="javascript:void(0)" 
                     (click)="toggleSubmenu(module, $event)"
                     [class.has-submenu]="module.submodules && module.submodules.length > 0">
                    <i [class]="module.icon || 'feather-circle'"></i>
                    <span>{{ module.name }}</span>
                    @if (module.submodules && module.submodules.length > 0) {
                      <span class="menu-arrow"></span>
                    }
                  </a>
                  
                  @if (module.submodules && module.submodules.length > 0) {
                    <ul class="nav flex-column submenu-collapse" 
                        [class.show]="openSubmenus().has(module.id)">
                      @for (submodule of module.submodules; track submodule.id) {
                        <li class="nav-item">
                          <a class="nav-link" 
                             [routerLink]="[submodule.url || '/']" 
                             routerLinkActive="active">
                            <i [class]="submodule.icon || 'feather-circle'"></i>
                            <span>{{ submodule.name }}</span>
                          </a>
                        </li>
                      }
                    </ul>
                  }
                </li>
              }
            }
          </ul>
        </div>
      </div>
    </aside>

    <!-- Sidebar Overlay for Mobile -->
    <div class="sidebar-overlay" 
         [class.show]="isOpen()" 
         (click)="closeSidebar()">
    </div>
  `,
  styles: [`
    /* Sidebar Styles */
    .sidebar {
      position: fixed;
      left: 0;
      top: 0;
      bottom: 0;
      width: 260px;
      background: #1e1e1e;
      z-index: 1000;
      transition: all 0.3s ease;
      overflow: hidden;
    }

    .sidebar-inner {
      height: 100%;
      overflow-y: auto;
      overflow-x: hidden;
    }

    .sidebar-inner::-webkit-scrollbar {
      width: 5px;
    }

    .sidebar-inner::-webkit-scrollbar-track {
      background: #1e1e1e;
    }

    .sidebar-inner::-webkit-scrollbar-thumb {
      background: #333;
      border-radius: 3px;
    }

    #sidebar-menu {
      padding: 20px 0;
    }

    #sidebar-menu ul {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .menu-title {
      padding: 20px 25px 10px;
      color: #6e6e6e;
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    .menu-title span {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 14px;
      font-weight: 700;
      color: #fff;
    }

    .nav-item {
      position: relative;
    }

    .nav-link {
      display: flex;
      align-items: center;
      padding: 12px 25px;
      color: #a0a0a0;
      font-size: 14px;
      font-weight: 500;
      text-decoration: none;
      transition: all 0.2s ease;
      border-left: 3px solid transparent;
    }

    .nav-link:hover {
      color: #fff;
      background: rgba(255, 255, 255, 0.05);
    }

    .nav-link.active {
      color: #fff;
      background: rgba(255, 255, 255, 0.1);
      border-left-color: #4a90e2;
    }

    .nav-link i {
      margin-right: 12px;
      font-size: 18px;
      width: 20px;
      text-align: center;
    }

    .nav-link span {
      flex: 1;
    }

    .menu-arrow {
      display: inline-block;
      width: 10px;
      height: 10px;
      border-right: 2px solid #6e6e6e;
      border-bottom: 2px solid #6e6e6e;
      transform: rotate(-45deg);
      transition: all 0.2s ease;
    }

    .nav-item.active .menu-arrow,
    .nav-item.show .menu-arrow {
      transform: rotate(45deg);
    }

    .submenu-collapse {
      display: none;
      list-style: none;
      padding: 0;
      margin: 0;
      background: rgba(0, 0, 0, 0.2);
    }

    .submenu-collapse.show {
      display: block;
    }

    .submenu-collapse .nav-link {
      padding: 10px 25px 10px 60px;
      font-size: 13px;
    }

    .submenu-collapse .nav-link i {
      font-size: 16px;
      margin-right: 8px;
    }

    /* Sidebar Overlay */
    .sidebar-overlay {
      display: none;
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.5);
      z-index: 999;
      opacity: 0;
      transition: opacity 0.3s ease;
    }

    .sidebar-overlay.show {
      display: block;
      opacity: 1;
    }

    /* Mobile Responsive */
    @media (max-width: 991px) {
      .sidebar {
        left: -260px;
      }

      .sidebar.open {
        left: 0;
      }

      .sidebar-overlay.show {
        display: block;
      }
    }
  `]
})
export class SidebarComponent implements OnInit, OnDestroy {
  private menuService = inject(MenuService);
  private subscription = new Subscription();

  isOpen = signal(false);
  openSubmenus = signal<Set<string>>(new Set());

  appName = this.menuService.appName;
  filteredModules = this.menuService.filteredModules;

  ngOnInit(): void {
    // Load menu data on init
    this.menuService.loadMenuData();
    console.log('Sidebar initialized, loading menu data');
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  toggleSidebar(): void {
    this.isOpen.update(v => !v);
  }

  closeSidebar(): void {
    this.isOpen.set(false);
  }

  toggleSubmenu(module: SystemModule, event: Event): void {
    event.preventDefault();
    
    if (module.submodules && module.submodules.length > 0) {
      this.openSubmenus.update(set => {
        const newSet = new Set(set);
        if (newSet.has(module.id)) {
          newSet.delete(module.id);
        } else {
          newSet.add(module.id);
        }
        return newSet;
      });
    } else {
      // No submodules - close sidebar on mobile
      this.closeSidebar();
    }
  }

  isModuleActive(module: SystemModule): boolean {
    return module.submodules?.some(sub => {
      const currentPath = window.location.pathname;
      return currentPath.includes(sub.url || '');
    }) || false;
  }
}
