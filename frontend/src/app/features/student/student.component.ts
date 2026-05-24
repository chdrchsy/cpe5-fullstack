import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { Subscription } from 'rxjs'; // 1. Added import
import { DocumentService } from '../../core/services/document';
import { FolderService } from '../../core/services/folder';
import { AuthService } from '../../core/services/auth';

@Component({
  selector: 'app-student-shell',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './student.component.html',
  styleUrls: ['./student.component.scss']
})
export class StudentComponent implements OnInit, OnDestroy {
  private docService = inject(DocumentService);
  private folderService = inject(FolderService);
  private authService = inject(AuthService);
  private router = inject(Router);

  activeStudent: any = null;
  liveFilesCount: number = 0;
  liveFoldersCount: number = 0;
  
  // 2. Added subscription tracker to prevent memory leaks
  private authSubscription: Subscription = new Subscription();

  ngOnInit(): void {
    // 3. REPLACED: Listen to the auth stream in real-time
    this.authSubscription = this.authService.currentUser$.subscribe(user => {
      if (user) {
        this.activeStudent = {
          fullName: user.fullName || user.full_name || 'Cherry Montse Sicat',
          idNumber: user.idNumber || user.id_number || '0325-0101',
          course: user.course || 'BS Computer Engineering',
          yearLevel: user.yearLevel || user.year_level || 'Student Account'
        };
      } else {
        this.setToFallbackProfile();
      }
    });

    // Keep counters synced
    this.docService.getStudentDocuments().subscribe({
      next: (res) => this.liveFilesCount = res ? res.length : 0,
      error: (err) => console.error('❌ Documents layout counter fail:', err)
    });

    this.folderService.getFolderTree().subscribe({
      next: (res) => this.liveFoldersCount = res ? res.length : 0,
      error: (err) => console.error('❌ Folders layout counter fail:', err)
    });
  }

  

  // 4. Added cleanup method
  ngOnDestroy(): void {
    this.authSubscription.unsubscribe();
  }


  private setToFallbackProfile(): void {
    this.activeStudent = {
      fullName: 'Cherry Montse Sicat',
      idNumber: '0325-0101',
      course: 'BS Computer Engineering',
      yearLevel: 'Student Account'
    };
  }

  logout(): void {
    this.authService.clearSession(); // Use your authService method
    this.router.navigate(['/auth/login']);
  }
}