import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap, BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private apiEndpoint = 'http://localhost:5001/api/auth';
  
  private currentUserSubject = new BehaviorSubject<any>(JSON.parse(localStorage.getItem('erdms_user_data') || 'null'));
  
  // This pipeline allows components to "listen" for updates
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor() {}

  // --- RESTORED REQUIRED METHODS ---
  isAuthenticated(): boolean { return localStorage.getItem('erdms_auth_token') !== null; }
  getToken(): string | null { return localStorage.getItem('erdms_auth_token'); }
  getUserRole(): string | null { return this.currentUserSubject.value?.role; }
  
  signUp(accountData: any): Observable<any> { 
    return this.http.post<any>(`${this.apiEndpoint}/signup`, accountData); 
  }
  
  login(credentials: any): Observable<any> {
    return this.http.post<any>(`${this.apiEndpoint}/login`, credentials).pipe(
      tap(response => {
        if (response?.token) {
          localStorage.setItem('erdms_auth_token', response.token);
          localStorage.setItem('erdms_user_data', JSON.stringify(response.user));
          this.currentUserSubject.next(response.user);
        }
      })
    );
  }

  updateLocalUserData(newData: any): void {
    // Merge existing user data with the new changes
    const updatedUser = { ...this.currentUserSubject.value, ...newData };
    
    // Save to browser memory
    localStorage.setItem('erdms_user_data', JSON.stringify(updatedUser));
    
    // BROADCAST: This line is what triggers the Dashboard to refresh automatically
    this.currentUserSubject.next(updatedUser); 
    console.log('Service broadcasted new data:', updatedUser);
  }

  getUserDetails(): any { return this.currentUserSubject.value; }
  
  clearSession(): void {
    localStorage.removeItem('erdms_auth_token');
    localStorage.removeItem('erdms_user_data');
    this.currentUserSubject.next(null);
  }
}