import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from '../header/header.component';
import { SidebarComponent } from '../sidebar/sidebar.component'; // Required for <app-sidebar>

@Component({
  selector: 'app-dashboard',
  standalone: true,

  // Import all components and modules used in the HTML template
  imports: [CommonModule, HeaderComponent, SidebarComponent],

  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {

  // Controls sidebar visibility for *ngIf="isSidebarVisible"
  isSidebarVisible: boolean = true;

  // Handles sidebar toggle event from the header component
  toggleSidebar(): void {
    this.isSidebarVisible = !this.isSidebarVisible;
  }

}