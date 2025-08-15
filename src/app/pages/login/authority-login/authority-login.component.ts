import { Component, Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from 'src/app/core/services/auth.service';

@Component({
  selector: 'app-authority-login',
  templateUrl: './authority-login.component.html',
  styleUrls: ['./authority-login.component.scss']
})
export class AuthorityLoginComponent {
  @Output() loginSuccess = new EventEmitter<void>();
  message = '';
  success = false;

  loginForm: FormGroup;

  constructor(private fb: FormBuilder, private authService: AuthService) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  login() {
    const { username, password } = this.loginForm.value;
    this.authService.loginAuthority(username, password).subscribe({
      next: res => {
        this.message = 'Login successful';
        this.success = true;
        setTimeout(() => this.loginSuccess.emit(), 1000);
      },
      error: err => {
        this.message = err.error.message || 'Invalid credentials';
        this.success = false;
      }
    });
  }
}
