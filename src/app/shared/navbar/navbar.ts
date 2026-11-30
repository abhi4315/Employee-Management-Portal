
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {

  isProfileOpen = false;
  searchText = '';

  toggleProfile(): void {
    this.isProfileOpen = !this.isProfileOpen;
  }

  closeMenus(): void {
    this.isProfileOpen = false;
  }

  logout(): void {
    alert('Logout functionality will be integrated with authentication.');
    this.closeMenus();
  }

  onSearch(): void {
    console.log('Search:', this.searchText);
  }
}
