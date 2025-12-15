import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class AdminService {
  private api = 'http://localhost:8000/api';

  constructor(private http: HttpClient) {}

  getUsers() {
    const token = localStorage.getItem('token');
    return this.http.get<any[]>(`${this.api}/admin/users`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }

  deleteUser(id: number) {
    const token = localStorage.getItem('token');
    return this.http.delete(`${this.api}/admin/users/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }

  getJobs() {
    const token = localStorage.getItem('token');
    return this.http.get<any[]>(`${this.api}/admin/jobs`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }

  deleteJob(id: number) {
    const token = localStorage.getItem('token');
    return this.http.delete(`${this.api}/admin/jobs/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }
}
