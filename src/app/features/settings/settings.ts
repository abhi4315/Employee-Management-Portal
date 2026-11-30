
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './settings.html',
  styleUrl: './settings.css'
})
export class Settings {

  profile = {
    fullName: 'Admin User',
    email: 'admin@employease.com',
    phone: '9876543210',
    role: 'Administrator'
  };

  preferences = {
    language: 'English',
    timeZone: 'Asia/Kolkata',
    dateFormat: 'DD/MM/YYYY'
  };

  notifications = {
    emailNotifications: true,
    employeeUpdates: true,
    departmentUpdates: false,
    systemAlerts: true
  };

  currentPassword = '';
  newPassword = '';
  confirmPassword = '';

  successMessage = '';
  errorMessage = '';

  saveProfile(): void {
    this.successMessage = 'Profile settings saved successfully!';
    this.errorMessage = '';
  }

  savePreferences(): void {
    this.successMessage = 'Preferences saved successfully!';
    this.errorMessage = '';
  }

  saveNotifications(): void {
    this.successMessage = 'Notification settings updated!';
    this.errorMessage = '';
  }

  changePassword(): void {
    this.successMessage = '';
    this.errorMessage = '';

    if (!this.currentPassword || !this.newPassword || !this.confirmPassword) {
      this.errorMessage = 'Please fill in all password fields.';
      return;
    }

    if (this.newPassword.length < 8) {
      this.errorMessage = 'New password must contain at least 8 characters.';
      return;
    }

    if (this.newPassword !== this.confirmPassword) {
      this.errorMessage = 'New password and confirm password do not match.';
      return;
    }

    this.successMessage = 'Password validation successful. Backend integration is required to update your password.';

    this.currentPassword = '';
    this.newPassword = '';
    this.confirmPassword = '';
  }

  clearMessages(): void {
    this.successMessage = '';
    this.errorMessage = '';
  }
}
