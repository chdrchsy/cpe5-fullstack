import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private http = inject(HttpClient);
  private baseEndpoint = 'http://localhost:5000/api/v1/admin';

  // =============== USER MANAGEMENT ENDPOINTS ===============
  getAllUsers(): Observable<any> {
    return this.http.get<any>(`${this.baseEndpoint}/users`);
  }

  toggleUserStatus(userId: number, isActive: boolean): Observable<any> {
    return this.http.patch<any>(`${this.baseEndpoint}/users/${userId}/status`, { isActive });
  }

  resetUserPassword(userId: number): Observable<any> {
    return this.http.post<any>(`${this.baseEndpoint}/users/${userId}/reset-password`, {});
  }

  // =============== DOCUMENT CONTROL ENDPOINTS ===============
  registerDocument(payload: any): Observable<any> {
    return this.http.post<any>(`${this.baseEndpoint}/documents`, payload);
  }

  deleteDocument(id: number): Observable<any> {
    return this.http.delete<any>(`${this.baseEndpoint}/documents/${id}`);
  }

  // =============== FOLDER HIERARCHY ENDPOINTS ===============
  getFolderTree(): Observable<any> {
    return this.http.get<any>(`${this.baseEndpoint}/folders/tree`);
  }

  createFolder(folderData: any): Observable<any> {
    return this.http.post<any>(`${this.baseEndpoint}/folders`, folderData);
  }

  // =============== AUDIT TRAIL LOG ENGINE ===============
  getAuditLogs(): Observable<any> {
    return this.http.get<any>(`${this.baseEndpoint}/logs`);
  }
}