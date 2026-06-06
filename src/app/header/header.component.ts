import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { SidebarService } from '../sidebar.service'; // तुमची सर्व्हिस इम्पोर्ट करा (पाथ तपासा)

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {

  // Constructor मध्ये Router आणि नवीन SidebarService दोन्ही ऍड केले आहेत
  constructor(
    private router: Router,
    private sidebarService: SidebarService
  ) { }

  onToggleSidebar() {
    // EventEmitter काढून आता आपण सर्व्हिसमधून फंक्शन कॉल करत आहोत
    this.sidebarService.toggleSidebar();
  }

  onLogout() {
    console.log("Logging out from Header...");
    this.router.navigate(['/login']);
  }
}