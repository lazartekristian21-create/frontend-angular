import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './home.html',
  styleUrl:'home.scss'
})
export class Home {
  q = '';
  constructor(private router: Router) {}
  search() { this.router.navigate(['/jobs'], { queryParams: { q: this.q } }); }
  prefill(role: 'seeker'|'employer') { sessionStorage.setItem('prefillRole', role); }
}
