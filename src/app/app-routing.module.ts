import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LandingPageComponent } from './pages/landing-page/landing-page.component';
import { CitizenDashboardComponent } from './pages/citizen-dashboard/citizen-dashboard.component';

const routes: Routes = [
  { path: '', component: LandingPageComponent }, // default route
  { path: 'citizen-dashboard', component: CitizenDashboardComponent }, // citizen page
  { path: '**', redirectTo: '' } // fallback
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
