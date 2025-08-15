import { Component, Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/core/services/auth.service';

@Component({
  selector: 'app-citizen-login',
  templateUrl: './citizen-login.component.html',
  styleUrls: ['./citizen-login.component.scss']
})
export class CitizenLoginComponent {
  @Output() loginSuccess = new EventEmitter<void>();

  otpSent = false;
  message = '';
  success = false;

  loginForm: FormGroup;

  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router) {
    this.loginForm = this.fb.group({
      mobile: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      otp: ['']
    });
  }

  sendOtp() {
    const mobile = this.loginForm.value.mobile;
    if (!this.loginForm.controls['mobile'].valid) return;

    this.authService.sendOtp(mobile).subscribe({
      next: res => {
        this.otpSent = true;
        this.message = res.message;
        this.success = true;
      },
      error: err => {
        this.message = err.error.message || 'Error sending OTP';
        this.success = false;
      }
    });
  }

//  verifyOtp() {
//   const { mobile, otp } = this.loginForm.value;
//   this.authService.verifyOtp(mobile, otp).subscribe({
//     next: res => {
//       this.message = res.message || 'Login successful!';
//       this.success = true;

//       // Navigate to Citizen Dashboard
//       setTimeout(() => {
//         this.router.navigate(['/citizen-dashboard']); 
//       }, 500); // small delay to show success message
//     },
//     error: err => {
//       this.message = err.error?.message || 'Invalid OTP';
//       this.success = false;
//     }
//   });
// }

verifyOtp() {
  const { mobile, otp } = this.loginForm.value;
  this.authService.verifyOtp(mobile, otp).subscribe({
    next: res => {
      this.message = res.message || 'Login successful!';
      this.success = true;

      // Save citizen object to localStorage
      if (res.user) {  // or res.citizen depending on your backend response
        localStorage.setItem('citizen', JSON.stringify(res.user));
      }

      // Navigate only after saving
      this.router.navigate(['/citizen-dashboard']);
    },
    error: err => {
      this.message = err.error.message || 'Invalid OTP';
      this.success = false;
    }
  });
}

}
