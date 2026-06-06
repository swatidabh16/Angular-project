import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms'; // ngModel साठी हे आवश्यक आहे
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule], // इथे FormsModule ऍड करा
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  username = '';
  password = '';

  constructor(private router: Router) { }

  onLogin() {
    // इथे तुम्ही युजरनेम आणि पासवर्ड चेक करू शकता (उदा. admin / admin123)
    if (this.username && this.password) {
      alert('लॉगिन यशस्वी!');
      // लॉगिन झाल्यावर डॅशबोर्ड पेजवर जा
      this.router.navigate(['/dashboard']);
    } else {
      alert('कृपया युजरनेम आणि पासवर्ड टाका.');
    }
  }
}