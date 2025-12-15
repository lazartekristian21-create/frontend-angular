import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ApplicationService {

  private api = 'http://localhost:8000/api';

  constructor(private http: HttpClient) {}

  getApplicants(jobId: number) {
    const token = localStorage.getItem('token');
    return this.http.get<any[]>(`${this.api}/applications/job/${jobId}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }

  approve(id: number) {
    const token = localStorage.getItem('token');
    return this.http.put(`${this.api}/applications/${id}/approve`, {}, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }

  reject(id: number) {
    const token = localStorage.getItem('token');
    return this.http.put(`${this.api}/applications/${id}/reject`, {}, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }

  hire(id: number) {
    const token = localStorage.getItem('token');
    return this.http.put(`${this.api}/applications/${id}/hire`, {}, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }

}
