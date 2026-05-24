import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FolderService } from '../../../core/services/folder';
import { DocumentService } from '../../../core/services/document';

@Component({
  selector: 'app-categories-view',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './categories.component.html',
  styleUrls: ['./categories.component.scss']
})
export class CategoriesComponent implements OnInit {
  folders: any[] = [];
  documents: any[] = [];
  activeFolder: any = null;

  constructor(
    private folderService: FolderService,
    private docService: DocumentService
  ) {}

  ngOnInit(): void {
    this.folderService.getFolderTree().subscribe(res => this.folders = res);
    this.docService.getStudentDocuments().subscribe(res => this.documents = res);
  }

  selectFolder(folder: any): void {
    this.activeFolder = folder;
  }

  get currentFolderDocuments(): any[] {
    if (!this.activeFolder) return [];
    return this.documents.filter(d => d.folder_id === this.activeFolder.folder_id);
  }

  download(doc: any): void {
    this.docService.downloadFile(doc.file_path);
  }
}