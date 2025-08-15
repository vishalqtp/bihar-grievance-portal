import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { OtpResponse } from 'src/app/shared/models/otp-response.model';
import { AuthorityLoginResponse } from 'src/app/shared/models/authority-login-response';

export interface UpdateProfileResponse {
  success: boolean;
  message?: string;
  user?: {
    id: number;
    name: string;
    mobile: string;
    address?: string;
    city?: string;
    state?: string;
    pincode?: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:3000/api/auth';

  constructor(private http: HttpClient) { }

  // Send OTP to mobile
  sendOtp(mobile: string): Observable<OtpResponse> {
    return this.http.post<OtpResponse>(`${this.apiUrl}/send-otp`, { mobile });
  }

  // Verify OTP
  verifyOtp(mobile: string, otp: string): Observable<OtpResponse> {
    return this.http.post<OtpResponse>(`${this.apiUrl}/verify-otp`, { mobile, otp });
  }

  // Authority login
  loginAuthority(username: string, password: string): Observable<AuthorityLoginResponse> {
    return this.http.post<AuthorityLoginResponse>(`${this.apiUrl}/login-authority`, { username, password });
  }

  // Update citizen profile
  updateCitizenProfile(profile: any): Observable<UpdateProfileResponse> {
    const citizenStr = localStorage.getItem('citizen');
    if (!citizenStr) {
      throw new Error('Mobile number not found in localStorage');
    }

    const mobile = JSON.parse(citizenStr).mobile;

    return this.http.put<UpdateProfileResponse>(
      `${this.apiUrl}/update-citizen-profile`,
      profile,
      {
        headers: { 'x-citizen-mobile': mobile }
      }
    );
  }

  // Alternate profile update (deprecated)
  updateProfile(profile: any) {
    const mobile = localStorage.getItem('mobile');
    if (!mobile) {
      throw new Error('Mobile number not found in localStorage');
    }

    return this.http.put('/api/auth/update-citizen-profile', profile, {
      headers: { 'x-citizen-mobile': mobile }
    });
  }

  // File a complaint
  fileComplaint(data: any, headers: any) {
    return this.http.post('http://localhost:3000/api/complaints/file', data, { headers });
  }

  // Get complaints of logged-in citizen
  getMyComplaints(): Observable<any> {
    const citizenStr = localStorage.getItem('citizen');
    const mobile = citizenStr ? JSON.parse(citizenStr).mobile : undefined;

    if (!mobile) {
      throw new Error('Citizen mobile missing in localStorage');
    }

    return this.http.get('http://localhost:3000/api/complaints/my-complaints', {
      headers: { 'x-citizen-mobile': mobile }
    });
  }
}
