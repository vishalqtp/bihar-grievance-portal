import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit {
  isCitizenDashboard = false;

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.checkDashboardRoute(this.router.url); // initial check

    // Listen to route changes
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.checkDashboardRoute(event.urlAfterRedirects);
      }
    });
  }

  checkDashboardRoute(url: string) {
    // Only show home/logout if in citizen dashboard
    this.isCitizenDashboard = url.includes('/citizen-dashboard');
  }

  logout() {
    // Clear local storage and navigate to landing page
    localStorage.removeItem('citizen');
    this.router.navigate(['/']);
  }
}
