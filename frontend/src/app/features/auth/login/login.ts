import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth'; 

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrls: ['./login.scss']
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  selectedRole: 'student' | 'admin' = 'student';
  showPassword = false;

  constructor(
    private fb: FormBuilder, 
    private router: Router,
    private authService: AuthService 
  ) {}

  ngOnInit(): void {
    // Ensure form is initialized immediately
    this.initForm();
  }

  initForm(): void {
    const emailPattern = this.selectedRole === 'student' 
      ? /^[0-9]{4}-[0-9]{4}@lspu\.edu\.ph$/ 
      : /^admin-[0-9]{4}@lspu\.edu\.ph$/;

    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.pattern(emailPattern)]],
      password: ['', [Validators.required]]
    });
  }

  setRole(role: 'student' | 'admin'): void {
    this.selectedRole = role;
    this.initForm(); // Re-initialize when role changes
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  redirectToSignup(): void {
    this.router.navigate(['/auth/signup'], { 
      queryParams: this.selectedRole === 'admin' ? { role: 'admin' } : {} 
    });
  }

  onSubmit(): void {
    if (this.loginForm.valid) {
      this.authService.login(this.loginForm.value).subscribe({
        next: () => {
          const role = this.authService.getUserRole();
          this.router.navigate([role === 'admin' ? '/admin/dashboard' : '/student/dashboard']);
        },
        error: (err) => {
          console.error('❌ Auth Error:', err);
          alert(err.error?.message || 'Login failed.');
        }
      });
    }
  }
}