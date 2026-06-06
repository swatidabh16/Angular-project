import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { DashboardComponent } from './dashboard/dashboard.component'; // डॅशबोर्ड कंपोनंट इम्पोर्ट करा
import { ContactMasterComponent } from './contact-master/contact-master.component';

export const routes: Routes = [
  // १. डिफॉल्ट राऊट: ॲप उघडल्यावर सर्वात आधी लॉगिन पेजवर पाठवेल
  { path: '', redirectTo: '/login', pathMatch: 'full' },

  // २. लॉगिन पेजचा राऊट
  { path: 'login', component: LoginComponent },

  // ३. डॅशबोर्डचा राऊट (लॉगिन यशस्वी झाल्यावर इथे जायचे)
  { path: 'dashboard', component: DashboardComponent },
  { path: 'contact-master', component: ContactMasterComponent },
];