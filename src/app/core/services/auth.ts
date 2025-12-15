import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private api = 'http://localhost:8000/api';
  private currentUser = new BehaviorSubject<any>(null);

  constructor(private http: HttpClient) {
    const raw = localStorage.getItem('currentUser');
    if (raw) this.currentUser.next(JSON.parse(raw));
  }

  register(data: any): Observable<any> {
    return this.http.post(`${this.api}/register`, data);
  }

  login(data: any): Observable<any> {
  return this.http.post(`${this.api}/login`, data).pipe(
    tap((res: any) => {
      localStorage.setItem('token', res.token);
      localStorage.setItem('currentUser', JSON.stringify(res.user));
      this.currentUser.next(res.user);
    })
  );
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('currentUser');
    this.currentUser.next(null);
  }

  getCurrentUser() {
    return this.currentUser.asObservable();
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  getProfile() {
    return this.http.get('http://localhost:8000/api/profile', {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    });
  }

  updateProfile(data: any) {
    return this.http.put('http://localhost:8000/api/profile', data, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    });
  }

}
