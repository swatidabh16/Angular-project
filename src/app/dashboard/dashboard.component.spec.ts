import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {

  constructor(private router: Router) { }

  onLogout(event: Event) {
    event.preventDefault(); // href="#" मुळे पेज रीलोड होऊ नये म्हणून
    console.log('Logged Out! Redirecting to Login...');
    this.router.navigate(['/login']); // लॉगिन पेजवर जाण्यासाठी
  }
}