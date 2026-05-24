import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth'; 

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './signup.html',
  styleUrls: ['./signup.scss']
})
export class SignupComponent implements OnInit {
  signupForm!: FormGroup;
  isAdminMode = false;

  courses = [
    { value: 'BS Information Technology', label: 'Bachelor of Science in Information Technology' },
    { value: 'BS Computer Science', label: 'Bachelor of Science in Computer Science' },
    { value: 'BS Biology', label: 'Bachelor of Science in Biology' },
    { value: 'BS Psychology', label: 'Bachelor of Science in Psychology' },
    { value: 'BS Office Administration', label: 'Bachelor of Science in Office Administration' },
    { value: 'BS Business Administration Marketing', label: 'Bachelor of Science in Business Administration Major in Marketing' },
    { value: 'BS Business Administration Finance', label: 'Bachelor of Science in Business Administration Major in Financial Management' },
    { value: 'BS Criminology', label: 'Bachelor of Science in Criminology' },
    { value: 'BS Electronics Engineering', label: 'Bachelor of Science in Electronics Engineering' },
    { value: 'BS Electrical Engineering', label: 'Bachelor of Science in Electrical Engineering' },
    { value: 'BS Computer Engineering', label: 'Bachelor of Science in Computer Engineering' },
    { value: 'BS Industrial Technology', label: 'Bachelor of Science in Industrial Technology' },
    { value: 'BS Hospital Management', label: 'Bachelor of Science in Hospital Management' },
    { value: 'BS Tourism Management', label: 'Bachelor of Science in Tourism Management' },
    { value: 'BS Secondary Education English', label: 'Bachelor of Science in Secondary Education Major in English' },
    { value: 'BS Secondary Education Math', label: 'Bachelor of Science in Secondary Education Major in Math' },
    { value: 'BS Secondary Education Science', label: 'Bachelor of Science in Secondary Education Major in Science' },
    { value: 'BS Secondary Education Filipino', label: 'Bachelor of Science in Secondary Education Major in Filipino' },
    { value: 'BS Secondary Education Social Science', label: 'Bachelor of Science in Secondary Education Major in Social Science' },
    { value: 'BS Elementary Education', label: 'Bachelor of Science in Elementary Education' },
    { value: 'BS Physical Education', label: 'Bachelor of Science in Physical Education' },
    { value: 'BS Technology and Livelihood Education Home Economics', label: 'Bachelor of Science in Technology and Livelihood Education Major in Home Economics' },
    { value: 'BS Technology and Livelihood Education Industrial Arts', label: 'Bachelor of Science in Technology and Livelihood Education Major in Industrial Arts' }
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder,
    private authService: AuthService 
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.isAdminMode = params['role'] === 'admin';
      this.initForm();
    });
  }

  initForm(): void {
    if (this.isAdminMode) {
      this.signupForm = this.fb.group({
        fullName: ['', [Validators.required]],
        adminCode: ['', [Validators.required]],
        email: ['', [Validators.required, Validators.email, Validators.pattern(/^[a-zA-Z0-9._%+-]+@lspu\.edu\.ph$/)]],
        password: ['', [Validators.required, Validators.minLength(8)]],
        confirmPassword: ['', [Validators.required]]
      }, { validators: this.passwordMatchValidator });
    } else {
      this.signupForm = this.fb.group({
        studentNumber: ['', [Validators.required, Validators.pattern(/^\d{4}-\d{4}$/)]],
        fullName: ['', [Validators.required]],
        course: ['', [Validators.required]],
        yearLevel: ['', [Validators.required]],
        email: ['', [Validators.required, Validators.email, Validators.pattern(/^[a-zA-Z0-9._%+-]+@lspu\.edu\.ph$/)]],
        password: ['', [Validators.required, Validators.minLength(8)]],
        confirmPassword: ['', [Validators.required]]
      }, { validators: this.passwordMatchValidator });
    }
  }

  passwordMatchValidator(g: FormGroup) {
    return g.get('password')?.value === g.get('confirmPassword')?.value
      ? null : { mismatch: true };
  }

  redirectToLogin(): void {
    this.router.navigate(['/auth/login']);
  }

  onSubmit(): void {
    if (this.signupForm.invalid) {
      this.signupForm.markAllAsTouched();
      return;
    }

    const formValues = this.signupForm.value;
    let payload: any = {};

    if (this.isAdminMode) {
      payload = {
        id_number: String(formValues.adminCode).trim(),
        full_name: String(formValues.fullName).trim(),
        role: 'admin',
        course: '',      
        year_level: '',  
        email: String(formValues.email).trim(),
        password: formValues.password
      };
    } else {
      payload = {
        id_number: String(formValues.studentNumber).trim(),
        full_name: String(formValues.fullName).trim(),
        role: 'student',
        course: formValues.course,
        year_level: formValues.yearLevel,
        email: String(formValues.email).trim(),
        password: formValues.password
      };
    }

    this.authService.signUp(payload).subscribe({
      next: (response: any) => {
        console.log('🎉 Saved securely into MySQL:', response);
        alert('Registration successful!');
        this.redirectToLogin();
      },
      error: (err: any) => {
        console.error('❌ Registration network failure:', err);
        const serverErrorDetail = err.error?.error || err.error?.message || 'Internal Server Error';
        alert(`Registration failed: ${serverErrorDetail}`);
      }
    });
  }
}