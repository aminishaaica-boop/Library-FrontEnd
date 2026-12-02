import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_URL } from '../config/config';


@Injectable({ providedIn: 'root' })
export class LibraryService {
  private http = inject(HttpClient);
  private url = API_URL + '/library';

  // ---------- user ----------
  register(data: any): Observable<any> {
    return this.http.post<any>(this.url + '/register', data);
  }

  login(data: any): Observable<any> {
    return this.http.post<any>(this.url + '/login', data);
  }

  getUserById(id: number): Observable<any> {
    return this.http.get<any>(this.url + '/user/' + id);
  }

  // ---------- issue ----------
  getAllIssues(): Observable<any[]> {
    return this.http.get<any[]>(this.url + '/issue');
  }

  getIssueById(id: number): Observable<any> {
    return this.http.get<any>(this.url + '/issue/' + id);
  }

  addIssue(data: any): Observable<any> {
    return this.http.post<any>(this.url + '/issue', data);
  }

  updateIssue(id: number, data: any): Observable<any> {
    return this.http.put<any>(this.url + '/issue/' + id, data);
  }

  deleteIssue(id: number): Observable<string> {
    return this.http.delete(this.url + '/issue/' + id, { responseType: 'text' });
  }
}