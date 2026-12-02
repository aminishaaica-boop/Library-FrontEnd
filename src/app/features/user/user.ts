import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { LibraryService } from '../../services/library-service';
import { ToastService } from '../../services/toast-service';

@Component({
  selector: 'app-user',
  imports: [ReactiveFormsModule],
  templateUrl: './user.html'
})
export class User implements OnInit {
  private fb = inject(FormBuilder);
  private service = inject(LibraryService);
  private router = inject(Router);
  private toastr = inject(ToastService);

  submitted = false;
  isRegisterMode = signal(false);   // false = Login, true = Register

  // reactive form model
  userForm = this.fb.group({
    name: ['', Validators.required],
    password: ['', [Validators.required, Validators.minLength(4)]],
    rememberMe: [false]
  });

  get f() {
    return this.userForm.controls;
  }

  ngOnInit(): void {
    if (sessionStorage.getItem('token')) {
      this.router.navigate(['/issues']);
      return;
    }

    // remembered name from localStorage
    const savedName = localStorage.getItem('rememberedName');
    if (savedName) {
      this.userForm.patchValue({ name: savedName, rememberMe: true });
    }
  }

  toggleMode(): void {
    this.isRegisterMode.set(!this.isRegisterMode());
    this.submitted = false;
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.userForm.invalid) {
      return;
    }

    const data = {
      name: this.userForm.value.name,
      password: this.userForm.value.password
    };

    if (this.isRegisterMode()) {
      this.register(data);
    } else {
      this.login(data);
    }
  }

  register(data: any): void {
    this.service.register(data).subscribe({
      next: () => {
        this.toastr.success('Registered successfully. Please login.');
        this.isRegisterMode.set(false);
        this.submitted = false;
      },
      error: (err) => {
        if (err.status === 0) {
          this.toastr.error('Cannot connect to backend');
        } else if (typeof err.error === 'string') {
          this.toastr.error(err.error);
        } else {
          this.toastr.error('Registration failed: ' + err.status);
        }
      }
    });
  }

  login(data: any): void {
    this.service.login(data).subscribe({
      next: (res) => {
        sessionStorage.setItem('token', res.token);        // sessionStorage
        sessionStorage.setItem('userName', res.name);

        if (this.userForm.value.rememberMe) {
          localStorage.setItem('rememberedName', data.name as string);   // localStorage
        } else {
          localStorage.removeItem('rememberedName');
        }

        this.toastr.success('Login successful');
        this.router.navigate(['/issue-form']);   // after login, open the form
      },
      error: (err) => {
        if (err.status === 0) {
          this.toastr.error('Cannot connect to backend');
        } else if (err.status === 401) {
          this.toastr.error('Invalid name or password');
        } else {
          this.toastr.error('Login failed: ' + err.status);
        }
      }
    });
  }
}