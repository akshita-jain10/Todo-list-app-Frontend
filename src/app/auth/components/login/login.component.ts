import { Component, OnInit, AfterViewInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { StorageService } from '../../services/storage/storage.service';

declare const google: any; // Needed for GIS library

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit, AfterViewInit {
  loginForm!: FormGroup;
  hidePassword = true;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private snackbar: MatSnackBar,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: [null, [Validators.required, Validators.email]],
      password: [null, [Validators.required]],
    });
  }

  ngOnInit(): void {}

  ngAfterViewInit(): void {
    google.accounts.id.initialize({
      client_id: '774579181798-5eo3g6c4tfvsqoj13lmdc2qls35sjto5.apps.googleusercontent.com',
      callback: (response: any) => this.handleGoogleLogin(response.credential)
    });

    google.accounts.id.renderButton(
      document.getElementById('googleSignInButton'),
      { theme: 'outline', size: 'large' }
    );
  }

  togglePasswordVisibility(): void {
    this.hidePassword = !this.hidePassword;
  }

  onSubmit(): void {
    if (this.loginForm.invalid) return;

    this.authService.login(this.loginForm.value).subscribe({
      next: (res: any) => this.handleLoginResponse(res, "Login successful"),
      error: () => this.snackbar.open("Login failed. Please try again.", "Close", { duration: 5000, panelClass: 'error-snackbar' })
    });
  }

  handleGoogleLogin(idToken: string): void {
    this.authService.googleLogin(idToken).subscribe({
      next: (res: any) => this.handleLoginResponse(res, "Google login successful"),
      error: () => this.snackbar.open("Google login failed. Please try again.", "Close", { duration: 5000, panelClass: 'error-snackbar' })
    });
  }

  private handleLoginResponse(res: any, successMessage: string): void {
  console.log('Login response:', res);
  
  if (res.userId) {
    const user = { 
      id: res.userId, 
      role: res.userRole,
      email: this.loginForm.get('email')?.value  // Get email from the form
    };
    StorageService.saveUser(user);
    StorageService.saveToken(res.jwt);

    if (StorageService.isAdminLoggedIn()) {
      this.router.navigateByUrl("/admin/dashboard");
    } else if (StorageService.isEmployeeLoggedIn()) {
      this.router.navigateByUrl("/employee/dashboard");
    }

    this.snackbar.open(successMessage, "Close", { duration: 5000 });
  } else {
    this.snackbar.open("Invalid credentials", "Close", { duration: 5000, panelClass: 'error-snackbar' });
  }
}
}
