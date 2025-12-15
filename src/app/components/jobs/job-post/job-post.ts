import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { JobService } from '../../../core/services/job';
import { Router, RouterModule } from '@angular/router';
import { QuillModule } from 'ngx-quill';

import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-job-post',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, QuillModule],
  templateUrl: './job-post.html'
})

export class JobPost implements OnInit {

  form!: FormGroup;
  message = '';
  isError = false;

  constructor(
    private fb: FormBuilder,
    private jobService: JobService,
    private router: Router
  ) {}

  ngOnInit() {
    this.form = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      location: ['', Validators.required],
      job_type: ['', Validators.required],
      duration: ['', Validators.required],
      salary: ['', Validators.required],
    });
  }

  submit() {
    if (this.form.invalid) return;

    this.jobService.postJob(this.form.value).subscribe({
      next: () => {
        this.message = 'Job posted successfully!';
        this.isError = false;

        setTimeout(() => this.router.navigate(['/employer-dashboard']), 1200);
      },
      error: () => {
        this.message = 'Failed to post job.';
        this.isError = true;
      }
    });
  }
}
