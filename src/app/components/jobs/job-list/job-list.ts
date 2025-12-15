import { Component, OnInit } from '@angular/core';
import { JobService } from '../../../core/services/job';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-job-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './job-list.html'
})
export class JobList implements OnInit {
  jobs: any[] = [];
  search = '';
  typeFilter = '';

  constructor(private jobService: JobService, private router: Router) {}

  ngOnInit() {
    this.loadJobs();
  }

  loadJobs() {
    this.jobService.listJobs(this.search, this.typeFilter).subscribe({
      next: jobs => this.jobs = jobs,
      error: err => console.error(err)
    });
  }


  onSearch() {
    this.loadJobs();
  }

  onTypeChange() {
    this.loadJobs();
  }

  goToJobDetail(id: number) {
    console.log('Navigating to job', id);
    this.router.navigate(['/job', id]);
  }
}
