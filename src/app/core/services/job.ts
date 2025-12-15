import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class JobService {
  private api = 'http://localhost:8000/api';

  constructor(private http: HttpClient) {}

  
  postJob(data: any) {
    const token = localStorage.getItem('token');
    return this.http.post(`${this.api}/jobs`, data, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  listJobs(search: string = '', type: string = '') {
    const params: any = {};

    if (search) params.search = search;
    if (type) params.type = type;

    return this.http.get<any[]>(`${this.api}/jobs`, { params });
  }


  getMyJobs(): Observable<any[]> {
    const token = localStorage.getItem('token');

    return this.http.get<any[]>(`${this.api}/employer/jobs`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  getMyApplications() {
    const token = localStorage.getItem('token');
    return this.http.get<any[]>(`${this.api}/applications`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }


  getJob(id: string | number) {
    return this.http.get(`${this.api}/jobs/${id}`);
  }

  getApplicants(jobId: number) {
    const token = localStorage.getItem('token');
    return this.http.get(`${this.api}/applications/job/${jobId}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }


  updateJob(id: number, data: any) {
    const token = localStorage.getItem('token');

    return this.http.put(`${this.api}/jobs/${id}`, data, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      }
    });
  }

  closeJob(id: number) {
    const token = localStorage.getItem('token');

    return this.http.patch(`${this.api}/jobs/${id}/close`, {}, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  deleteJob(id: number) {
    const token = localStorage.getItem('token');
    return this.http.delete(`http://localhost:8000/api/jobs/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }

}
