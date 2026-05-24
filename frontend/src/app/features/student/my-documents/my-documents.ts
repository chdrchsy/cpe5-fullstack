import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DocumentService } from '../../../core/services/document';

@Component({
  selector: 'app-my-documents-view',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './my-documents.html',
  styleUrls: ['./my-documents.scss']
})
export class MyDocumentsComponent implements OnInit {
  documentList: any[] = [];

  constructor(private docService: DocumentService) {}

  ngOnInit(): void {
    this.docService.getStudentDocuments().subscribe(res => this.documentList = res);
  }

  download(doc: any): void {
    this.docService.downloadFile(doc.file_path);
  }
}