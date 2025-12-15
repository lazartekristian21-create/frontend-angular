import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.html'
})
export class Profile implements OnInit {
  user: any = null;
  editing = false;

  constructor(private auth: AuthService) {}

  ngOnInit() {
    this.loadProfile();
  }

  loadProfile() {
    this.auth.getProfile().subscribe({
      next: res => this.user = res,
      error: err => console.error('Profile API error', err)
    });
  }

  saveProfile() {
    this.auth.updateProfile(this.user).subscribe({
      next: () => {
        alert('Profile updated successfully!');
        this.editing = false;
        this.loadProfile(); // reload fresh data
      },
      error: err => {
        console.error('Update error', err);
        alert('Failed to update profile.');
      }
    });
  }
}
