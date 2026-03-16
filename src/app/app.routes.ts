import { Routes } from '@angular/router';
import { LayoutComponent } from './features/layout/layout.component';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      {
        path: '',
        redirectTo: 'departments',
        pathMatch: 'full'
      },
      {
        path: 'departments',
        loadComponent: () =>
          import('./features/departments/departments.component')
            .then(m => m.DepartmentsComponent)
      },
      {
        path: 'services',
        loadComponent: () =>
          import('./features/services/services.component')
            .then(m => m.ServicesComponent)
      },
      {
        path: 'employees',
        loadComponent: () =>
          import('./features/employees/employees.component')
            .then(m => m.EmployeesComponent)
      },
      {
      path: 'employees/:id',
      loadComponent: () =>
        import('./features/employees/employee-detail/employee-detail.component')
          .then(m => m.EmployeeDetailComponent)
    }
    ]
  },
  {
    path: '**',
    redirectTo: ''
  }
];
