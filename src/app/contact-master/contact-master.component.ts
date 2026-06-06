import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

// Import Header and Sidebar components
import { HeaderComponent } from '../header/header.component';
import { SidebarComponent } from '../sidebar/sidebar.component';

@Component({
  selector: 'app-contact-master',
  standalone: true,
  // Make sure HeaderComponent and SidebarComponent are included in imports
  imports: [CommonModule, ReactiveFormsModule, HeaderComponent, SidebarComponent],
  templateUrl: './contact-master.component.html',
  styleUrls: ['./contact-master.component.css']
})
export class ContactMasterComponent implements OnInit {
  contactForm!: FormGroup;

  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
    // Initialize the form with validations
    this.contactForm = this.fb.group({
      contactName: ['', [Validators.required, Validators.minLength(1), Validators.maxLength(20)]],
      email: ['', [Validators.required, Validators.email]]
    });
  }

  // Remove all spaces while typing in the Contact Name field
  onNameInput(event: any) {
    let value = event.target.value;
    value = value.replace(/\s/g, ''); // Remove all spaces
    this.contactForm.get('contactName')?.setValue(value, { emitEvent: false });
  }

  // Remove all spaces while typing in the Email field
  onEmailInput(event: any) {
    let value = event.target.value;
    value = value.replace(/\s/g, '');
    this.contactForm.get('email')?.setValue(value, { emitEvent: false });
  }

  onSave() {
    if (this.contactForm.valid) {
      console.log('Saved Data:', this.contactForm.value);
      alert('Contact name added successfully!');
      this.contactForm.reset(); // Clear the form after successful save
    } else {
      this.contactForm.markAllAsTouched(); // Show validation errors for invalid form
    }
  }

  onCancel() {
    this.contactForm.reset(); // Clear the form when Cancel is clicked
  }
}