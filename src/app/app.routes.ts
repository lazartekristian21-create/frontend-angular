import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Login} from './components/auth/login/login';
import { Register } from './components/auth/register/register';
import { JobList } from './components/jobs/job-list/job-list';
import { JobPost } from './components/jobs/job-post/job-post';
import { SeekerDashboard } from './components/dashboard/seeker-dashboard/seeker-dashboard';
import { EmployerDashboard } from './components/dashboard/employer-dashboard/employer-dashboard';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'jobs', component: JobList },
  { path: 'post-job', component: JobPost },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'seeker-dashboard', component: SeekerDashboard },
  { path: 'employer-dashboard', component: EmployerDashboard },
  {path: 'edit-job/:id',
    loadComponent: () =>
      import('./components/jobs/job-edit/job-edit').then(m => m.JobEdit)},
  {path: 'job/:id',
    loadComponent: () =>
      import('./components/jobs/job-detail/job-detail').then(m => m.JobDetail)},
  {path: 'job/:id/applicants',
    loadComponent: () =>
      import('./components/pages/applicants-list/applicants-list').then(m => m.ApplicantsList)},
  {path: 'admin-dashboard',
    loadComponent: () => import('./components/dashboard/admin-dashboard/admin-dashboard').then(m => m.AdminDashboard)},
  { path: 'profile', loadComponent: () => import('./components/pages/profile/profile').then(m => m.Profile) },
  { path: '**', redirectTo: '' }
];
