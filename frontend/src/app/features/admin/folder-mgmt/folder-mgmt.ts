import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-folder-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './folder-mgmt.html',
  styleUrls: ['./folder-mgmt.scss']
})
export class FolderManagementComponent implements OnInit {
  folders: any[] = [];
  rootFolders: any[] = [];
  
  totalFolders = 0; sharedCount = 0; restrictedCount = 0;

  showCreateModal = false;
  newFolderName = '';
  selectedParentId: number | null = null;
  selectedAccessLevel = 'PUBLIC';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.refreshFolderHierarchy();
  }

  refreshFolderHierarchy(): void {
    this.http.get<any[]>('http://localhost:3000/api/v1/folders').subscribe({
      next: (data) => {
        this.folders = data;
        this.totalFolders = data.length;
        this.sharedCount = data.filter(f => f.access_level === 'SHARED').length;
        this.restrictedCount = data.filter(f => f.access_level === 'RESTRICTED').length;
        
        this.buildHierarchyTree();
      }
    });
  }

  buildHierarchyTree(): void {
    // Isolate parent rows lacking external mapping dependencies
    this.rootFolders = this.folders.filter(f => !f.parent_folder_id);
    
    // Embed structural multi-tier layout dependencies
    this.rootFolders.forEach(root => {
      root.children = this.folders.filter(f => f.parent_folder_id === root.id);
    });
  }

  createFolderNode(): void {
    if (!this.newFolderName.trim()) return;

    const payload = {
      name: this.newFolderName,
      parent_folder_id: this.selectedParentId,
      access_level: this.selectedAccessLevel
    };

    this.http.post('http://localhost:3000/api/v1/folders', payload).subscribe({
      next: () => {
        this.refreshFolderHierarchy();
        this.showCreateModal = false;
        this.newFolderName = '';
        this.selectedParentId = null;
      }
    });
  }

  deleteFolderNode(id: number): void {
    if (confirm('Purge this folder configuration framework? All embedded items will decouple.')) {
      this.http.delete(`http://localhost:3000/api/v1/folders/${id}`).subscribe({
        next: () => this.refreshFolderHierarchy()
      });
    }
  }
}