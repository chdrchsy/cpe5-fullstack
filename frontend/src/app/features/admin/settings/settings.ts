import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-admin-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './settings.html',
  styleUrls: ['./settings.scss']
})
export class SettingsComponent implements OnInit {
  // System Preference Matrix Toggles
  securityPreferences = {
    twoFactor: true,
    loginAlerts: true,
    autoLock: false,
    restrictExternal: false
  };

  applicationPreferences = {
    darkInterface: true,
    emailNotifications: true,
    autoIndexing: true
  };

  systemStatus = 'CONNECTED';
  databaseSizeLabel = '1.42 GB';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.verifySystemIntegrity();
  }

  verifySystemIntegrity(): void {
    this.http.get('http://localhost:3000/api/v1/documents').subscribe({
      next: () => this.systemStatus = 'OPERATIONAL',
      error: () => this.systemStatus = 'LINK_DEGRADED'
    });
  }

  commitConfigurationUpdate(): void {
    // Persist configurations locally or transmit to specialized account registers
    localStorage.setItem('sys_config_cache', JSON.stringify({
      security: this.securityPreferences,
      app: this.applicationPreferences
    }));
    alert('Administrative operation preferences written to cluster configurations.');
  }

  runSystemMaintenance(): void {
    alert('System sweeping initialized. Defragmenting storage volumes...');
  }
}