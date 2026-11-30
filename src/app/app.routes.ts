import { Routes } from '@angular/router';

import { Dashboard } from './features/dashboard/dashboard';
import { Employees } from './features/employees/employees';
import { Departments } from './features/departments/departments';
import { Reports } from './features/reports/reports';
import { Settings } from './features/settings/settings';
import { Support } from './features/support/support';

export const routes: Routes = [
  { path: '', component: Dashboard },
  { path: 'employees', component: Employees },
  { path: 'departments', component: Departments },
  { path: 'reports', component: Reports },
  { path: 'settings', component: Settings },
  { path: 'support', component: Support },
  { path: '**', redirectTo: '' }
];