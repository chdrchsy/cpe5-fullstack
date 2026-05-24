import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin-logs',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './logs-audit.html',
  styleUrls: ['./logs-audit.scss']
})
export class LogsComponent implements OnInit {
  auditLogs: any[] = [];
  totalLogs = 0;
  failedCount = 0;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.fetchAuditLogs();
  }

  fetchAuditLogs(): void {
    this.http.get<any[]>('http://localhost:3000/api/v1/audit').subscribe({
      next: (data) => {
        this.auditLogs = data;
        this.totalLogs = data.length;
        this.failedCount = data.filter(l => l.action_status === 'FAILED').length;
      }
    });
  }

  extractLogsToCSV(): void {
    if (this.auditLogs.length === 0) return;
    
    // Construct valid comma separated file rows directly within client runtime memory layers
    const headers = 'ID,Timestamp,User ID,Action,Status,IP Target\n';
    const lines = this.auditLogs.map(l => 
      `${l.id},"${l.timestamp}",${l.user_id},"${l.action_performed}","${l.action_status}","${l.ip_address}"`
    ).join('\n');
    
    const blob = new Blob([headers + lines], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.setAttribute('download', `ERDMS_Core_AuditTrail_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}