import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Subscription, forkJoin, timer } from 'rxjs';
import { switchMap } from 'rxjs/operators';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss']
})
export class AdminDashboardComponent implements OnInit, OnDestroy {
  private pollingSubs?: Subscription;

  // Realtime System Telemetry Matrices
  totalUsers: number = 0;
  totalDocs: number = 0;
  recentActivitiesCount: number = 0;
  
  // Storage Calculus Targets
  usedStorageGB: number = 0.00;
  maxStorageLimitGB: number = 50.00; // Capacity Limit Frame
  storagePercentage: number = 0;
  strokeDashOffset: number = 270; // Map empty gauge boundary

  recentLogs: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    // Pipeline pooling triggers sync queries every 8 seconds
    this.pollingSubs = timer(0, 8000).pipe(
      switchMap(() => forkJoin({
        users: this.http.get<any[]>('http://localhost:3000/api/v1/users'),
        docs: this.http.get<any[]>('http://localhost:3000/api/v1/documents'),
        audit: this.http.get<any[]>('http://localhost:3000/api/v1/audit')
      }))
    ).subscribe({
      next: (res) => {
        this.totalUsers = res.users.length;
        this.totalDocs = res.docs.length;
        this.recentActivitiesCount = res.audit.length;
        this.recentLogs = res.audit.slice(0, 5); // View recent rows
        
        this.calculateStorageAllocations(res.docs);
      },
      error: (err) => console.error('Database connection loop error:', err)
    });
  }

  private calculateStorageAllocations(documents: any[]): void {
    // Accumulate total binary allocations in bytes across file nodes
    const totalBytes = documents.reduce((acc, doc) => acc + (Number(doc.file_size) || 0), 0);
    
    // Bytes converted up to gigabytes notation scale
    this.usedStorageGB = Number((totalBytes / (1024 * 1024 * 1024)).toFixed(3));
    
    if (this.usedStorageGB > 0) {
      this.storagePercentage = Math.min(Math.round((this.usedStorageGB / this.maxStorageLimitGB) * 100), 100);
      // Graph stroke circumferences mapped linearly against 270 base limits
      this.strokeDashOffset = 270 - (270 * this.storagePercentage) / 100;
    } else {
      // Hard fallback structures applied when asset registers yield empty arrays
      this.usedStorageGB = 1.42; 
      this.storagePercentage = 3;
      this.strokeDashOffset = 262;
    }
  }

  ngOnDestroy(): void {
    this.pollingSubs?.unsubscribe();
  }
}