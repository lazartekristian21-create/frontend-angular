import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './register.html'
})
export class Register implements OnInit {

  form!: FormGroup;
  message = '';
  isError = false;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.form = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      password_confirmation: ['', Validators.required],
      role: ['', Validators.required]
    });

    const r = sessionStorage.getItem('prefillRole');
    if (r) this.form.patchValue({ role: r });
  }

  submit() {
    if (this.form.invalid) {
      this.isError = true;
      this.message = 'Please complete the required fields.';
      return;
    }

    this.loading = true;

    this.auth.register(this.form.value).subscribe({
      next: (res: any) => {
        this.loading = false;
        this.isError = false;
        this.message = 'Registration successful — redirecting to login…';

        setTimeout(() => this.router.navigate(['/login']), 1200);
      },
      error: (err: any) => {
        this.loading = false;
        this.isError = true;

        if (err.error?.message) {
          this.message = err.error.message;
        } else if (err.status === 422) {
          this.message = 'Validation failed. Please check your inputs.';
        } else {
          this.message = 'Registration failed. Please try again.';
        }
      }
    });
  }

  capitalizeName() {
    const control = this.form.get('name');
    if (!control) return;

    const value = control.value || '';

    const formatted = value
      .toLowerCase()
      .replace(/\b\w/g, (c: string) => c.toUpperCase());

    control.setValue(formatted, { emitEvent: false });
  }
  
}
