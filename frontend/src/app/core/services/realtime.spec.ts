import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RealtimeService {
  private socket!: WebSocket;
  
  // Real-time notification badge streams
  private notificationCount = new BehaviorSubject<number>(0);
  
  // Real-time dashboard statistic streams
  private totalUsers = new BehaviorSubject<number>(0);
  private activeFolders = new BehaviorSubject<number>(0);
  private encryptedRecords = new BehaviorSubject<number>(0);
  private storageUsageGb = new BehaviorSubject<number>(0);

  constructor() {
    this.connectWebSocket();
  }

  // Connects to the backend server WebSocket pipeline
  private connectWebSocket(): void {
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const wsUrl = `${protocol}//${window.location.hostname}:5000/api/v1/stream`;
    
    this.socket = new WebSocket(wsUrl);

    this.socket.onmessage = (event) => {
      try {
        const payload = JSON.parse(event.data);
        this.routeRealtimeEvent(payload);
      } catch (err) {
        console.error('Failed parsing real-time transactional event stream:', err);
      }
    };

    this.socket.onclose = () => {
      // Re-establish connection automatically every 5 seconds if a dropout occurs
      setTimeout(() => this.connectWebSocket(), 5000);
    };
  }

  // Routes data events straight into their respective BehaviorSubject lines
  private routeRealtimeEvent(payload: { type: string; value: any }): void {
    switch (payload.type) {
      case 'NOTIFICATION_COUNT':
        this.notificationCount.next(payload.value);
        break;
      case 'METRIC_USERS':
        this.totalUsers.next(payload.value);
        break;
      case 'METRIC_FOLDERS':
        this.activeFolders.next(payload.value);
        break;
      case 'METRIC_RECORDS':
        this.encryptedRecords.next(payload.value);
        break;
      case 'METRIC_STORAGE':
        this.storageUsageGb.next(payload.value);
        break;
    }
  }

  // Observable accessors for components to link onto via async pipes
  getNotificationCount(): Observable<number> { return this.notificationCount.asObservable(); }
  getTotalUsers(): Observable<number> { return this.totalUsers.asObservable(); }
  getActiveFolders(): Observable<number> { return this.activeFolders.asObservable(); }
  getEncryptedRecords(): Observable<number> { return this.encryptedRecords.asObservable(); }
  getStorageUsage(): Observable<number> { return this.storageUsageGb.asObservable(); }
}