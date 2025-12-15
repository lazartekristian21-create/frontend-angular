import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { JobService } from '../../../core/services/job';
import { AuthService } from '../../../core/services/auth';

@Component({
  selector: 'app-seeker-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: 'seeker-dashboard.html',
  styleUrls: ['./seeker-dashboard.css'],
})
export class SeekerDashboard implements OnInit {
  user: any = null; // <--- add this
  myApplications: any[] = [];

  constructor(private jobService: JobService, private auth: AuthService) {}

  ngOnInit() {
    // load logged-in user
    this.auth.getCurrentUser().subscribe(u => this.user = u);

    // load applications
    this.loadMyApplications();
  }

  loadMyApplications() {
    this.jobService.getMyApplications().subscribe({
      next: res => this.myApplications = res,
      error: err => console.error('Failed to load applications', err)
    });
  }

}
