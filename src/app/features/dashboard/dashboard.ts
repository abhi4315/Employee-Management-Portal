
import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {

  totalEmployees = 120;
  activeEmployees = 105;
  totalDepartments = 8;
  employeesOnLeave = 15;

  recentEmployees = [
    {
      name: 'Rahul Sharma',
      email: 'rahul@gmail.com',
      department: 'IT',
      designation: 'Software Developer',
      status: 'Active'
    },
    {
      name: 'Priya Patil',
      email: 'priya@gmail.com',
      department: 'HR',
      designation: 'HR Executive',
      status: 'Active'
    },
    {
      name: 'Amit Kulkarni',
      email: 'amit@gmail.com',
      department: 'Finance',
      designation: 'Accountant',
      status: 'On Leave'
    },
    {
      name: 'Sneha Joshi',
      email: 'sneha@gmail.com',
      department: 'IT',
      designation: 'UI Developer',
      status: 'Active'
    },
    {
      name: 'Vikas More',
      email: 'vikas@gmail.com',
      department: 'Marketing',
      designation: 'Marketing Executive',
      status: 'Active'
    }
  ];

}
