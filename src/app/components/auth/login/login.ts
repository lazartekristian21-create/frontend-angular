import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { AuthService } from '../../../core/services/auth';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './login.html'
})
export class Login implements OnInit {

  form!: FormGroup;
  loading = false;
  message = '';
  isError = false;

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.form = this.fb.group({
      email: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  submit() {
    if (this.form.invalid) return;

    this.loading = true;

    this.auth.login(this.form.value).subscribe({
      next: (res: any) => {
        this.loading = false;
        this.isError = false;

        const user = res.user;

        this.message = 'Login successful';

        if (user.role === 'employer') {
          this.router.navigate(['/employer-dashboard']);
        } else if (user.role === 'seeker') {
          this.router.navigate(['/seeker-dashboard']);
        } 
        else if (user.role === 'admin') {
          this.router.navigate(['/admin-dashboard']);
        } 
      },

      error: (err: any) => {
        this.loading = false;
        this.isError = true;

        if (err.status === 401) {
          this.message = 'Incorrect email or password.';
        } else {
          this.message = 'Login failed — please try again.';
        }
      }
    });
  }
}
