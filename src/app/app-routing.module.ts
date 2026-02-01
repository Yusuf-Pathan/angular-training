import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';
import { AuthLayoutComponent } from './layout/auth-layout/auth-layout.component';

const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {
        path: 'dashboard',
        loadChildren: () =>
          import('./features/dashboard/dashboard.module').then(
            (m) => m.DashboardModule,
          ),
        pathMatch: 'full',
      },
      {
        path: 'upload',
        loadChildren: () =>
          import('./features/upload/upload.module').then((m) => m.UploadModule),
      },
      {
        path: 'viewer',
        loadChildren: () =>
          import('./features/viewer/viewer.module').then((m) => m.ViewerModule),
      },
      {
        path: 'cheque-print',
        loadChildren: () =>
          import('./features/cheque-print/cheque-print.module').then(
            (m) => m.ChequePrintModule,
          ),
      },
    ],
  },
  {
    path: 'auth',
    component: AuthLayoutComponent,
    children: [
      {
        path: 'login',
        loadChildren: () =>
          import('./auth/login/login.module').then((m) => m.LoginModule),
      },
    ],
  },
  { path: '**', redirectTo: '' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
