import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LandingPageComponent } from './pages/landing-page/landing-page.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CitizenLoginComponent } from './pages/login/citizen-login/citizen-login.component';
import { AuthorityLoginComponent } from './pages/login/authority-login/authority-login.component';
import { HttpClientModule } from '@angular/common/http';
import { CitizenDashboardComponent } from './pages/citizen-dashboard/citizen-dashboard.component';
import { NavbarComponent } from './shared/navbar/navbar.component';

@NgModule({
  declarations: [
    AppComponent,
    LandingPageComponent,
    ProfileComponent,
    CitizenLoginComponent,
    AuthorityLoginComponent,
    CitizenDashboardComponent,
    NavbarComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
