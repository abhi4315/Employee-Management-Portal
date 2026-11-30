
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {

  isMobileMenuOpen = false;

  menuItems = [
    {
      title: 'Dashboard',
      icon: 'bi-speedometer2',
      route: '/'
    },
    {
      title: 'Employees',
      icon: 'bi-people',
      route: '/employees'
    },
    {
      title: 'Departments',
      icon: 'bi-building',
      route: '/departments'
    },
    {
      title: 'Reports',
      icon: 'bi-bar-chart',
      route: '/reports'
    },
    {
      title: 'Settings',
      icon: 'bi-gear',
      route: '/settings'
    }
  ];

  toggleSidebar(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  closeSidebar(): void {
    this.isMobileMenuOpen = false;
  }

}
