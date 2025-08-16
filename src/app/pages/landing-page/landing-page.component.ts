import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/core/services/auth.service';

@Component({
  selector: 'app-landing-page',
  templateUrl: './landing-page.component.html',
  styleUrls: ['./landing-page.component.scss']
})
export class LandingPageComponent {

  constructor(private router: Router, private authService: AuthService) {}

  showModal = false;
  role = '';
  mobile = '';
  otp = '';
  otpSent = false;
  username = '';
  password = '';

  mobileMessage = '';
  otpMessage = '';
  authorityMessage = '';
  mobileSuccess = false;
  otpSuccess = false;
  authoritySuccess = false;

  openLoginModal(selectedRole: string) {
    this.role = selectedRole;
    this.showModal = true;
    this.otpSent = false;
    this.mobile = '';
    this.otp = '';
  }

  closeLoginModal() {
    this.showModal = false;
  }

  sendOtp() {
    if (!/^[0-9]{10}$/.test(this.mobile)) {
      this.mobileMessage = 'Please enter a valid 10-digit mobile number.';
      this.mobileSuccess = false;
      return;
    }

    this.authService.sendOtp(this.mobile).subscribe({
      next: (res) => {
        this.otpSent = true;
        this.mobileMessage = res.message || 'OTP sent successfully.';
        this.mobileSuccess = true;
      },
      error: (err) => {
        this.mobileMessage = err.error?.message || 'Error sending OTP.';
        this.mobileSuccess = false;
      }
    });
  }


  loginAuthority() {
    if (this.username && this.password) {
      this.authorityMessage = 'Login successful!';
      this.authoritySuccess = true;
      setTimeout(() => this.closeLoginModal(), 1000);
    } else {
      this.authorityMessage = 'Please enter username and password.';
      this.authoritySuccess = false;
    }
  }
}
