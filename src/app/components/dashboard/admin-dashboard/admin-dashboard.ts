import { Component, OnInit } from '@angular/core';
import { AdminService } from '../../../core/services/admin';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-dashboard.html'
})
export class AdminDashboard implements OnInit {
  users: any[] = [];
  jobs: any[] = [];

  constructor(private adminService: AdminService) {}

  ngOnInit() {
    this.loadUsers();
    this.loadJobs();
  }

  loadUsers() {
    this.adminService.getUsers().subscribe(users => this.users = users);
  }

  loadJobs() {
    this.adminService.getJobs().subscribe(jobs => this.jobs = jobs);
  }

  deleteUser(user: any) {
    if (confirm(`Delete user ${user.name}?`)) {
      this.adminService.deleteUser(user.id).subscribe(() => this.loadUsers());
    }
  }

  deleteJob(job: any) {
    if (confirm(`Delete job ${job.title}?`)) {
      this.adminService.deleteJob(job.id).subscribe(() => this.loadJobs());
    }
  }
}
