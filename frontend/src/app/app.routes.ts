import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  // 1. Base URL Routing Redirect Strategy
  { path: '', redirectTo: 'auth/login', pathMatch: 'full' },

  // 2. Authentication Access Module Engine
  {
    path: 'auth',
    children: [
      { path: '', redirectTo: 'login', pathMatch: 'full' },
      { 
        path: 'login', 
        loadComponent: () => import('./features/auth/login/login').then(m => m.LoginComponent) 
      },
      // ✨ FIXED: Added your signup lazy-loaded module layout path line right here!
      {
        path: 'signup',
        loadComponent: () => import('./features/auth/signup/signup').then(m => m.SignupComponent)
      }
    ]
  },

  // 3. Student Lazy-Loaded Dashboard Feature Workspace Set
  {
    path: 'student',
    canActivate: [authGuard],
    loadComponent: () => import('./features/student/student.component').then(m => m.StudentComponent),
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', loadComponent: () => import('./features/student/dashboard/dashboard').then(m => m.DashboardComponent) },
      { path: 'my-documents', loadComponent: () => import('./features/student/my-documents/my-documents').then(m => m.MyDocumentsComponent) },
      { path: 'search', loadComponent: () => import('./features/student/search/search').then(m => m.SearchComponent) },
      { path: 'categories', loadComponent: () => import('./features/student/categories/categories').then(m => m.CategoriesComponent) },
      { path: 'profile', loadComponent: () => import('./features/student/profile/profile').then(m => m.ProfileComponent) },
      { path: 'notifications', loadComponent: () => import('./features/student/notifications/notifications').then(m => m.NotificationsComponent) }
    ]
  },

  // 4. Admin Feature Workspace Control Set (Merged Secure Block)
  {
    path: 'admin',
    canActivate: [authGuard],
    loadComponent: () => import('./features/admin/admin.component').then(m => m.AdminComponent),
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { 
        path: 'dashboard', 
        loadComponent: () => import('./features/admin/dashboard/dashboard').then(m => m.AdminDashboardComponent) 
      },
      { 
        path: 'users', 
        loadComponent: () => import('./features/admin/user-mgmt/user-mgmt').then(m => m.UserManagementComponent) 
      },
      { 
        path: 'folders', 
        loadComponent: () => import('./features/admin/folder-mgmt/folder-mgmt').then(m => m.FolderManagementComponent) 
      },
      { 
        path: 'documents', 
        loadComponent: () => import('./features/admin/docu-mgmt/docu-mgmt').then(m => m.DocuManagementComponent) 
      },
      { 
        path: 'logs', 
        loadComponent: () => import('./features/admin/logs-audit/logs-audit').then(m => m.LogsComponent) 
      },
      { 
        path: 'settings', 
        loadComponent: () => import('./features/admin/settings/settings').then(m => m.SettingsComponent) 
      }
    ]
  },

  // 5. Catch-All Wildcard Router Fallback Handler
  { path: '**', redirectTo: 'auth/login' }
];