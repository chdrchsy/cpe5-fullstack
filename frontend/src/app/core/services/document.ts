import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DocumentService {
  private http = inject(HttpClient);
  
  // ✨ FIXED: Pointing directly to your active Port 5001 Node Server
  private apiBase = 'http://localhost:5001/api/documents';

  // Fetch real-time records from your MySQL document tables
  getStudentDocuments(): Observable<any[]> {
    return this.http.get<any[]>(this.apiBase);
  }

  // Trigger file stream downloads directly from your uploads directory
  downloadFile(filePath: string): void {
    window.open(`http://localhost:5001/${filePath}`, '_blank');
  }
}