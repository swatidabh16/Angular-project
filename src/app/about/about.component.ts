import { Component } from '@angular/core';
import { RouterModule } from '@angular/router'; // 👈 महत्त्वाचे

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterModule], // 👈 इथे जोडा
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent { }