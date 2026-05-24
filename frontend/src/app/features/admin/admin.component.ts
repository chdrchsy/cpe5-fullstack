import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-admin-shell',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.scss']
})
export class AdminComponent implements OnInit {
  currentAdmin = {
    name: 'Administrator',
    role: 'System Admin',
    initial: 'A'
  };
  
  notificationCount: number = 0;

  constructor(private router: Router) {}

  ngOnInit(): void {
    // Attempt session parse from localized client authorization vaults
    const rawSession = localStorage.getItem('auth_user');
    if (rawSession) {
      try {
        const parsed = JSON.parse(rawSession);
        this.currentAdmin.name = parsed.name || 'Administrator';
        this.currentAdmin.role = parsed.role || 'System Admin';
        this.currentAdmin.initial = this.currentAdmin.name.charAt(0).toUpperCase();
      } catch (e) {
        console.error('Failed to parse secure session profile tokens.');
      }
    }
  }

  executeLogout(event: Event): void {
    event.preventDefault();
    localStorage.removeItem('auth_user');
    localStorage.removeItem('auth_token');
    this.router.navigate(['/auth/login']);
  }
}