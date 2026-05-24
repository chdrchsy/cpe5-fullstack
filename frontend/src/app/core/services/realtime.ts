import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RealtimeService {
  private http = inject(HttpClient);
  private unreadCount$ = new BehaviorSubject<number>(0);

  getNotificationCount(): Observable<number> {
    return this.unreadCount$.asObservable();
  }
}