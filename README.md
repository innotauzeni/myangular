# Darasys Angular Dashboard

A modern, mobile-friendly Angular 17+ dashboard with responsive sidebar and topbar that integrates with your ASP.NET MVC backend.

## Features

- **Responsive Design**: Mobile-friendly with collapsible sidebar
- **Role-based Menu**: Dynamically fetches and displays system modules based on user permissions
- **Modern UI**: Clean, professional design with smooth animations
- **Authentication**: JWT-based authentication with token management
- **Signals**: Uses Angular Signals for reactive state management
- **Lazy Loading**: Optimized performance with lazy-loaded routes

## Project Structure

```
angular-dashboard/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── sidebar/        # Sidebar component
│   │   │   └── topbar/         # Topbar component
│   │   ├── guards/             # Route guards
│   │   ├── interceptors/       # HTTP interceptors
│   │   ├── layout/             # Main layout
│   │   ├── models/             # TypeScript interfaces
│   │   ├── pages/              # Page components
│   │   │   ├── dashboard/
│   │   │   └── login/
│   │   ├── services/           # Business logic services
│   │   │   ├── auth.service.ts
│   │   │   └── menu.service.ts
│   │   ├── app.component.ts
│   │   ├── app.config.ts
│   │   └── app.routes.ts
│   ├── environments/
│   ├── styles.scss
│   └── index.html
├── angular.json
├── package.json
└── tsconfig.json
```

## Prerequisites

- Node.js 18+ 
- Angular CLI 17+

## Setup

1. **Install dependencies**:
   ```bash
   cd angular-dashboard
   npm install
   ```

2. **Configure API URL**:
   
   Edit `src/environments/environment.ts` to set your API base URL:
   ```typescript
   export const environment = {
     production: false,
     apiBaseUrl: 'http://localhost:5000/api'
   };
   ```

3. **Run development server**:
   ```bash
   npm start
   # or
   ng serve
   ```

4. **Open browser**: Navigate to `http://localhost:4200`

## API Integration

The dashboard expects the following API endpoints from your ASP.NET MVC backend:

### Authentication
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout  
- `GET /api/auth/me` - Get current user

### Menu/System Modules
- `GET /api/system-modules?includeSubmodules=true&includeDeleted=false` - Get all modules with submodules

### General Settings
- `GET /api/general-settings` - Get application settings

## Menu Data Structure

The sidebar expects the following JSON structure from the API:

```json
[
  {
    "id": "guid",
    "name": "Module Name",
    "icon": "feather-users",
    "accessName": "Module.Access",
    "order": 1,
    "submodules": [
      {
        "id": "guid",
        "name": "Submodule",
        "icon": "feather-user",
        "url": "controllerName",
        "accessName": "Submodule.Access",
        "order": 1
      }
    ]
  }
]
```

## Key Features Implementation

### MVC SidebarViewComponent Equivalent

The Angular [`SidebarComponent`](src/app/components/sidebar/sidebar.component.ts) replicates your MVC `SideBarViewComponent`:
- Fetches system modules with submodules
- Filters by user roles/permissions
- Orders modules and submodules
- Supports nested submenus

### MVC TopBarViewComponent Equivalent

The Angular [`TopbarComponent`](src/app/components/topbar/topbar.component.ts) replicates your MVC `TopBarViewComponent`:
- Shows user fullname (uppercase)
- Shows user role
- Provides user dropdown menu

## Building for Production

```bash
ng build --configuration production
```

The output will be in the `dist/darasys-dashboard` directory.

## Customization

### Adding New Pages

1. Create a new component in `src/app/pages/`
2. Add route in `src/app/app.routes.ts`:
   ```typescript
   {
     path: 'new-page',
     loadComponent: () => import('./pages/new-page/new-page.component')
       .then(m => m.NewPageComponent)
   }
   ```

### Modifying Sidebar

Edit [`sidebar.component.ts`](src/app/components/sidebar/sidebar.component.ts) to customize the sidebar appearance and behavior.

## License

MIT License
