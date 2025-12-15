import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { JobService } from '../../../core/services/job';
import { ApplicationService } from '../../../core/services/application';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-applicants-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './applicants-list.html'
})
export class ApplicantsList implements OnInit {

  applicants: any[] = [];
  jobId!: number;

  constructor(
    private route: ActivatedRoute,
    private jobService: JobService,
    private applicationService: ApplicationService,  
  ) {}

  ngOnInit() {
    this.jobId = Number(this.route.snapshot.paramMap.get('id'));

    this.jobService.getApplicants(this.jobId).subscribe({
      next: (res: any) => {
        this.applicants = res;
      },
      error: (err) => {
        console.error(err);
        alert("Failed to load applicants");
      }
    });
    }

  approve(a: any) {
    this.applicationService.approve(a.id).subscribe(() => {
        a.status = 'approved';
        alert("Applicant approved");
    });
    }

    reject(a: any) {
    this.applicationService.reject(a.id).subscribe(() => {
        a.status = 'rejected';
        alert("Applicant rejected");
    });
    }

    hire(a: any) {
    this.applicationService.hire(a.id).subscribe(() => {
        a.status = 'hired';
        alert("Applicant hired!");
    });
    }

}
