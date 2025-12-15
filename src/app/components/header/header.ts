import { Component, OnInit } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './header.html',
  styleUrls: ['./header.css'],
})
export class Header implements OnInit {

  user: any = null;

  constructor(private auth: AuthService, private router: Router) {}


  ngOnInit(): void {
    this.auth.getCurrentUser().subscribe(u => {
      this.user = u;
    });
  }

  logout() {
    this.auth.logout();
  }

  getInitials(name: string): string {
    if (!name) return '';
    const names = name.split(' ');
    if (names.length === 1) return names[0].charAt(0).toUpperCase();
    return (names[0].charAt(0) + names[names.length - 1].charAt(0)).toUpperCase();
  }
  goToProfile() {
    this.router.navigate(['/profile']);
  }
}
