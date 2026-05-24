import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth';
import { DocumentService } from '../../../core/services/document';
import { DashboardService } from '../../../core/services/dashboard';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.html'
})
export class DashboardComponent implements OnInit {
  private authService = inject(AuthService);
  private docService = inject(DocumentService);
  private dashboardService = inject(DashboardService);
  
  studentProfile: any = {};
  recentDocuments: any[] = [];
  dashboardStats: any = { availableDocuments: 0, downloadedDocuments: 0, documentCategories: 0, profileStatus: 'ACTIVE' };

  ngOnInit(): void {
    // This listener is now looking for both key naming conventions
    this.authService.currentUser$.subscribe(user => {
      console.log('Dashboard received user:', user); // F12 CONSOLE CHECK
      if (user) {
        this.studentProfile = {
          // Look for 'fullName' OR 'full_name'
          fullName: user.fullName || user.full_name || 'User',
          // Look for 'idNumber' OR 'id_number'
          idNumber: user.idNumber || user.id_number || 'N/A',
          // Look for 'course'
          course: user.course || 'Unassigned'
        };
      }
    });
    this.loadDocs();
    this.loadStats();
  }

  private loadDocs() { this.docService.getStudentDocuments().subscribe((d: any[]) => this.recentDocuments = d); }
  private loadStats() { this.dashboardService.getSystemStats().subscribe((d: any) => this.dashboardStats = d); }

  download(doc: any): void { this.docService.downloadFile(doc.file_path); }
}