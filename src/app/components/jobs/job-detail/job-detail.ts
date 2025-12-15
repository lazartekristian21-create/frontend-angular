import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { JobService } from '../../../core/services/job';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule} from '@angular/forms';
import { Router  } from '@angular/router';

@Component({
  selector: 'app-job-detail',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './job-detail.html'
})
export class JobDetail implements OnInit {
  job: any = null;
  loading = true;
  applying = false;
  showApplyForm = false;

  // form fields
  fullName = '';
  mobileNumber = '';

  constructor(
    private route: ActivatedRoute, 
    private jobService: JobService, 
    private http: HttpClient,
    private router: Router,
  ){}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.jobService.getJob(id).subscribe({
      next: res => {
        this.job = res;
        this.loading = false;
      },
      error: err => {
        console.error('Job API error', err);
        this.loading = false;
      }
    });
  }

  openApplyForm() {
    this.showApplyForm = true;
  }

  resumeFile: File | null = null;

  onFileSelected(event: any) {
    this.resumeFile = event.target.files[0];
  }

  submitApplication() {
    if (!this.fullName || !this.mobileNumber) {
      alert('Please fill all fields');
      return;
    }

    const token = localStorage.getItem('token');
    const formData = new FormData();

    formData.append('full_name', this.fullName);
    formData.append('mobile_number', this.mobileNumber);

    if (this.resumeFile) {
      formData.append('resume', this.resumeFile);
    }

    this.applying = true;

    this.http.post(
      `http://localhost:8000/api/jobs/${this.job.id}/apply`,
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    ).subscribe({
      next: () => {
        alert('Application submitted!');
        this.router.navigate(['/seeker-dashboard']);
        this.applying = false;
      },
      error: () => {
        alert('Failed to apply');
        this.applying = false;
      }
    });
  }

}
