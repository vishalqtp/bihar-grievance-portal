import { Component } from '@angular/core';
import { AuthService } from 'src/app/core/services/auth.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
  isLoggedIn = false;

  constructor(private authService: AuthService) {
    // subscribe to login status
  //   this.authService.isLoggedIn$.subscribe(status => {
  //     console.log('Navbar: isLoggedIn changed ->', status); // debug
  //     this.isLoggedIn = status;
  //   });
  // }

  // logout() {
  //   console.log('Logout button clicked'); // debug
  //   this.authService.logout();
  // }
}}
