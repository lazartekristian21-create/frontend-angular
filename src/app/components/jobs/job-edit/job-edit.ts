import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { JobService } from '../../../core/services/job';

@Component({
  selector: 'app-job-edit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './job-edit.html'
})
export class JobEdit implements OnInit {

  form!: FormGroup;
  jobId!: number;
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private jobService: JobService,
    private router: Router
  ) {}

  ngOnInit() {
    this.jobId = Number(this.route.snapshot.paramMap.get('id'));

    this.form = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      location: ['', Validators.required],
      job_type: ['', Validators.required],  // <- must match
      duration: ['', Validators.required],
      salary: ['', Validators.required],
    });


    // Load job details for editing
    this.jobService.getMyJobs().subscribe(jobs => {
      const job = jobs.find(j => j.id === this.jobId);
      if (!job) return;

      this.form.patchValue(job);
      this.loading = false;
    });
  }

  submit() {
    if (this.form.invalid) return;

    this.jobService.updateJob(this.jobId, this.form.value).subscribe({
      next: () => {
        alert("Job updated successfully!");
        this.router.navigate(['/employer-dashboard']);
      },
      error: () => alert("Update failed")
    });
  }
}
