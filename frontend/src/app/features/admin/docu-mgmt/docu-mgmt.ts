import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-docu-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './docu-mgmt.html',
  styleUrls: ['./docu-mgmt.scss']
})
export class DocuManagementComponent implements OnInit {
  documents: any[] = [];
  folders: any[] = [];
  
  totalCount = 0; restrictedCount = 0;

  // Form Binding Properties
  selectedFile: File | null = null;
  uploadMetadata = { title: '', folder_id: null as number | null, access_level: 'PUBLIC', category: 'Academic' };

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.syncDocumentEnvironment();
  }

  syncDocumentEnvironment(): void {
    this.http.get<any[]>('http://localhost:3000/api/v1/documents').subscribe({
      next: (data) => {
        this.documents = data;
        this.totalCount = data.length;
        this.restrictedCount = data.filter(d => d.access_level === 'RESTRICTED').length;
      }
    });

    this.http.get<any[]>('http://localhost:3000/api/v1/folders').subscribe({
      next: (data) => this.folders = data
    });
  }

  handleFileDropTarget(event: any): void {
    const files = event.target.files || event.dataTransfer?.files;
    if (files && files.length > 0) {
      this.selectedFile = files[0];
      if (!this.uploadMetadata.title) {
        this.uploadMetadata.title = this.selectedFile!.name;
      }
    }
  }

  executeUploadPipeline(): void {
    if (!this.selectedFile) {
      alert('Please select or drop a physical file payload first.');
      return;
    }

    const formData = new FormData();
    formData.append('document', this.selectedFile);
    formData.append('title', this.uploadMetadata.title);
    formData.append('access_level', this.uploadMetadata.access_level);
    formData.append('category', this.uploadMetadata.category);
    if (this.uploadMetadata.folder_id) {
      formData.append('folder_id', String(this.uploadMetadata.folder_id));
    }

    this.http.post('http://localhost:3000/api/v1/documents/upload', formData).subscribe({
      next: () => {
        this.syncDocumentEnvironment();
        this.selectedFile = null;
        this.uploadMetadata.title = '';
      },
      error: (err) => console.error('Upload validation processing failure:', err)
    });
  }

  purgeDocumentIndex(id: number): void {
    if (confirm('Purge this asset record profile permanently from disk structures?')) {
      this.http.delete(`http://localhost:3000/api/v1/documents/${id}`).subscribe({
        next: () => this.syncDocumentEnvironment()
      });
    }
  }
}