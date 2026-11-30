
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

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

  constructor(private router: Router) {}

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
    const search = this.searchText.trim();

    this.closeMenus();

    this.router.navigate(['/employees'], {
      queryParams: search ? { search } : {}
    });
  }
}
