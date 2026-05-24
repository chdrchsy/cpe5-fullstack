import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private http = inject(HttpClient);
  
  // Directly targeting the documents endpoint base
  private apiBase = 'http://localhost:5001/api/documents';

  /**
   * Fetches the global metrics (Available Documents, Categories count, etc.)
   * Maps straight to: GET http://localhost:5001/api/documents/stats
   */
  getSystemStats(): Observable<any> {
    return this.http.get<any>(`${this.apiBase}/stats`);
  }
}