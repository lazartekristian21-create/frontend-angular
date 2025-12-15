import { Component, OnInit } from '@angular/core';
import { JobService } from '../../../core/services/job';
import { AuthService } from '../../../core/services/auth';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-employer-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: 'employer-dashboard.html',
  styleUrls: ['./employer-dashboard.css'],
})
export class EmployerDashboard implements OnInit {

  jobs: any[] = [];
  user: any = null;

  constructor(
    private auth: AuthService,
    private jobService: JobService,
    private router: Router
  ) {}

  ngOnInit() {
    this.auth.getCurrentUser().subscribe(u => {
      this.user = u;

      if (u) {
        this.jobService.getMyJobs().subscribe({
          next: (res) => this.jobs = res,
          error: () => console.log('Failed to load jobs')
        });
      }
    });
  }

  edit(job: any) {
    this.router.navigate(['/edit-job', job.id]);
  }

  viewApplicants(job: any) {
    this.router.navigate(['/job', job.id, 'applicants']);
  }

  close(job: any) {
    if (!confirm("Are you sure you want to close this job?")) return;

    this.jobService.closeJob(job.id).subscribe({
      next: () => {
        job.status = 'closed';  // update UI
        alert("Job closed successfully!");
      },
      error: () => alert("Failed to close job")
    });
  }

  deleteJob(job: any) {
    if (!confirm(`Are you sure you want to delete "${job.title}"?`)) return;

    this.jobService.deleteJob(job.id).subscribe({
      next: () => {
        alert('Job deleted successfully');
        this.jobs = this.jobs.filter(j => j.id !== job.id);
      },
      error: err => {
        console.error(err);
        alert('Failed to delete job');
      }
    });
  }
  

}
