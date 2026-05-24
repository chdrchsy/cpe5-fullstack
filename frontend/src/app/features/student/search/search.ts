import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DocumentService } from '../../../core/services/document';

@Component({
  selector: 'app-search-view',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './search.html',
  styleUrls: ['./search.scss']
})
export class SearchComponent implements OnInit {
  masterDocuments: any[] = [];
  queryText: string = '';

  constructor(private docService: DocumentService) {}

  ngOnInit(): void {
    this.docService.getStudentDocuments().subscribe(res => this.masterDocuments = res);
  }

  get searchedResults(): any[] {
    if (!this.queryText.trim()) return this.masterDocuments;
    return this.masterDocuments.filter(d => 
      d.title.toLowerCase().includes(this.queryText.toLowerCase()) ||
      d.category_name?.toLowerCase().includes(this.queryText.toLowerCase())
    );
  }

  download(doc: any): void {
    this.docService.downloadFile(doc.file_path);
  }
}