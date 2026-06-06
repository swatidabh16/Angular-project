import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SidebarService } from '../sidebar.service'; // पाथ तपासा

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent implements OnInit {

  // येथून @Input() काढून टाकले आहे
  isSidebarCollapsed: boolean = false;

  openMenus: { [key: string]: boolean } = {
    profile: false,
    settings: false
  };

  // Constructor मध्ये SidebarService ऍड केली आहे
  constructor(private sidebarService: SidebarService) { }

  // ॲप सुरु झाल्यावर ही सर्व्हिस आपोआप चेक करेल की साईडबार ओपन ठेवायचा की क्लोज
  ngOnInit() {
    this.sidebarService.isCollapsed$.subscribe(collapsed => {
      this.isSidebarCollapsed = collapsed;
    });
  }

  toggleMenu(menu: string): void {
    this.openMenus[menu] = !this.openMenus[menu];
  }

  onLogout(event: Event): void {
    event.preventDefault();
    console.log('Logout button clicked!');
  }
}