import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../../../core/services/auth';

@Component({
  selector: 'app-profile-view',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.html',
  styleUrls: ['./profile.scss']
})
export class ProfileComponent implements OnInit {
  private http = inject(HttpClient);
  private authService = inject(AuthService);

  profileData: any = { full_name: '', id_number: '', email: '', course: '' };
  isEditing = false;
  isLoading = false; 

  ngOnInit(): void {
    const user = this.authService.getUserDetails();
    if (user) {
      this.profileData = {
        full_name: user.full_name || user.fullName || '',
        id_number: user.id_number || user.idNumber || '',
        email: user.email || '',
        course: user.course || ''
      };
    }
  }

  toggleEditMode(): void {
  if (this.isEditing) {
    // Transform the data to match backend requirements
    const payload = {
      full_name: this.profileData.fullName || this.profileData.full_name,
      course: this.profileData.course,
      id_number: this.profileData.idNumber || this.profileData.id_number
    };

    console.log('Sending this payload to server:', payload);

    this.http.put('http://localhost:5001/api/users/update', payload).subscribe({
      next: (res) => {
        console.log('Success!', res);
  
       // 1. Get the current user data from local storage
       const userData = JSON.parse(localStorage.getItem('erdms_user_data') || '{}');
  
       // 2. Merge the new data with the old data
       const updatedData = { ...userData, ...payload };
  
       // 3. Save it back to local storage
       localStorage.setItem('erdms_user_data', JSON.stringify(updatedData));
  
       alert('Changes saved!');
       this.isEditing = false;
       // Optional: window.location.reload(); // If you want to force a clean refresh
        console.log('Success:', res);
        this.authService.updateLocalUserData(payload);
        alert('Changes saved successfully!');
        this.isEditing = false;
      },
      error: (err) => {
        console.error('Update failed. Check backend:', err);
      }
    });
  } else {
    this.isEditing = true;
  }
 }
}