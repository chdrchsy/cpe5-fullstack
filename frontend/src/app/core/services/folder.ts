import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FolderService {
  private apiBase = 'http://localhost:5001/api/folders';

  constructor(private http: HttpClient) {}

  // Fetch categorized folder nodes from your database
  getFolderTree(): Observable<any[]> {
    return this.http.get<any[]>(this.apiBase);
  }
}