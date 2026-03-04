import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, tap, catchError, of } from 'rxjs';
import { environment } from '@environments/environment';
import { SystemModule, GeneralSetting } from '@app/models/system-module.model';
import { ApiResponse } from '@app/models/api-response.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class MenuService {
  private readonly apiUrl = `${environment.apiBaseUrl}/SystemModules`;
  private readonly settingsUrl = `${environment.apiBaseUrl}/GeneralSettings`;

  // Signals for reactive state management
  private _modules = signal<SystemModule[]>([]);
  private _generalSettings = signal<GeneralSetting | null>(null);
  private _isLoading = signal<boolean>(false);

  // Public computed values
  readonly modules = this._modules.asReadonly();
  readonly generalSettings = this._generalSettings.asReadonly();
  readonly isLoading = this._isLoading.asReadonly();

  readonly appName = computed(() => this._generalSettings()?.name || 'Darasys');
  
  readonly appLogo = computed(() => this._generalSettings()?.logo || '/assets/images/logo.png');
  
  readonly appSmallLogo = computed(() => this._generalSettings()?.smallLogo || '/assets/images/favicon.ico');

  // Filtered modules based on user permissions
  readonly filteredModules = computed(() => {
    // Use injected authService directly
    const user = this.authService.currentUser();
    if (!user) return [];

    return this._modules()
      .filter(module => this.hasAccess(module.accessName))
      .sort((a, b) => (a.order || 0) - (b.order || 0))
      .map(module => ({
        ...module,
        submodules: (module.submodules || [])
          .filter(submodule => this.hasAccess(submodule.accessName))
          .sort((a, b) => (a.order || 0) - (b.order || 0))
      }));
  });

  private authService: AuthService = inject(AuthService);

  constructor(private http: HttpClient) {}

  /**
   * Set auth service (kept for backwards compatibility, now uses inject)
   */
  setAuthService(auth: AuthService) {
    // Now using inject(AuthService) directly, this method kept for compatibility
  }

  /**
   * Check if user has access to a specific permission/role
   */
  hasAccess(accessName: string | undefined): boolean {
    // If no access name is specified, allow access (show the module)
    if (!accessName) return true;
    
    const user = this.authService.currentUser();
    if (!user) return false;

    const userRoles = user.roles || [];
    const userPermissions = user.permissions || [];
    
    // If user has any role, show all modules (access control can be refined later)
    if (userRoles.length > 0 || userPermissions.length > 0) {
      return true;
    }
    
    return userRoles.includes(accessName) || userPermissions.includes(accessName);
  }

  /**
   * Fetch all system modules with submodules
   */
  fetchSystemModules(includeSubmodules = true, includeDeleted = false): Observable<ApiResponse<SystemModule[]>> {
    this._isLoading.set(true);
    
    let params = new HttpParams()
      .set('includeSubmodules', includeSubmodules.toString())
      .set('includeDeleted', includeDeleted.toString());

    return this.http.get<ApiResponse<SystemModule[]>>(this.apiUrl, { params }).pipe(
      tap(response => {
        if (response.isSuccess && response.data) {
          this._modules.set(response.data);
        }
        this._isLoading.set(false);
      }),
      catchError(error => {
        console.error('Error fetching system modules:', error);
        this._isLoading.set(false);
        return of({ isSuccess: false, data: [] } as ApiResponse<SystemModule[]>);
      })
    );
  }

  /**
   * Fetch general settings
   */
  fetchGeneralSettings(): Observable<ApiResponse<GeneralSetting[]>> {
    return this.http.get<ApiResponse<GeneralSetting[]>>(this.settingsUrl).pipe(
      tap(response => {
        if (response.isSuccess && response.data && response.data.length > 0) {
          this._generalSettings.set(response.data[0]);
        }
      }),
      catchError(error => {
        console.error('Error fetching general settings:', error);
        return of({ isSuccess: false, data: [] } as ApiResponse<GeneralSetting[]>);
      })
    );
  }

  /**
   * Load all menu data (modules and settings)
   */
  loadMenuData(): void {
    this.fetchSystemModules().subscribe();
    this.fetchGeneralSettings().subscribe();
  }

  /**
   * Clear menu data on logout
   */
  clearMenuData(): void {
    this._modules.set([]);
    this._generalSettings.set(null);
  }
}
