import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-mgmt.html',
  styleUrls: ['./user-mgmt.scss']
})
export class UserManagementComponent implements OnInit {
  usersList: any[] = [];
  filteredUsers: any[] = [];
  
  // Operational State Matrices
  totalCount = 0; activeCount = 0; adminCount = 0; inactiveCount = 0;

  // Search/Filter Bindings
  searchTerm: string = '';
  selectedRole: string = 'All Roles';
  selectedStatus: string = 'All Statuses';

  // Structural Input Binding Map
  showAddModal = false;
  newUser = { first_name: '', last_name: '', email: '', role: 'STUDENT', status: 'ACTIVE' };

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.fetchSystemUsers();
  }

  fetchSystemUsers(): void {
    this.http.get<any[]>('http://localhost:3000/api/v1/users').subscribe({
      next: (data) => {
        this.usersList = data;
        this.applyFilterPipelines();
        this.calculateMetrics();
      },
      error: (err) => console.error('Error fetching users matrix:', err)
    });
  }

  calculateMetrics(): void {
    this.totalCount = this.usersList.length;
    this.activeCount = this.usersList.filter(u => u.status === 'ACTIVE').length;
    this.adminCount = this.usersList.filter(u => u.role === 'ADMIN').length;
    this.inactiveCount = this.usersList.filter(u => u.status === 'INACTIVE').length;
  }

  applyFilterPipelines(): void {
    this.filteredUsers = this.usersList.filter(user => {
      const matchesSearch = !this.searchTerm || 
        `${user.first_name} ${user.last_name}`.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(this.searchTerm.toLowerCase());
      
      const matchesRole = this.selectedRole === 'All Roles' || user.role === this.selectedRole.toUpperCase();
      const matchesStatus = this.selectedStatus === 'All Statuses' || user.status === this.selectedStatus.toUpperCase();

      return matchesSearch && matchesRole && matchesStatus;
    });
  }

  createNewUser(): void {
    if (!this.newUser.email || !this.newUser.first_name) return;
    
    this.http.post('http://localhost:3000/api/v1/users', this.newUser).subscribe({
      next: () => {
        this.fetchSystemUsers();
        this.showAddModal = false;
        this.newUser = { first_name: '', last_name: '', email: '', role: 'STUDENT', status: 'ACTIVE' };
      }
    });
  }

  toggleAccountState(user: any): void {
    const toggledStatus = user.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
    this.http.put(`http://localhost:3000/api/v1/users/${user.id}`, { status: toggledStatus }).subscribe({
      next: () => this.fetchSystemUsers()
    });
  }

  purgeUserAccount(id: number): void {
    if (confirm('Are you sure you want to completely purge this user record?')) {
      this.http.delete(`http://localhost:3000/api/v1/users/${id}`).subscribe({
        next: () => this.fetchSystemUsers()
      });
    }
  }
}