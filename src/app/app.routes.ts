import { Routes } from '@angular/router';
import { AuthLayout } from './layout/auth-layout/auth-layout';
import { MainLayout } from './layout/main-layout/main-layout';
import { User } from './features/user/user';
import { IssueList } from './features/issue-list/issue-list';
import { IssueForm } from './features/issue-form/issue-form';

export const routes: Routes = [
  { path: '', redirectTo: 'user', pathMatch: 'full' },

  // login page: no navbar
  {
    path: '',
    component: AuthLayout,
    children: [{ path: 'user', component: User }]
  },

  // all other pages: navbar
  {
    path: '',
    component: MainLayout,
    children: [
      { path: 'issues', component: IssueList },
      { path: 'issue-form', component: IssueForm },
      { path: 'issue-form/:id', component: IssueForm }
    ]
  },

  { path: '**', redirectTo: 'user' }
];