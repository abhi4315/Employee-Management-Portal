
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {

  // Dashboard summary cards
  totalEmployees = 120;
  activeEmployees = 105;
  totalDepartments = 8;
  employeesOnLeave = 15;

  // Weekly attendance
  attendanceData = [
    { day: 'Mon', percentage: 92 },
    { day: 'Tue', percentage: 88 },
    { day: 'Wed', percentage: 95 },
    { day: 'Thu', percentage: 85 },
    { day: 'Fri', percentage: 90 },
    { day: 'Sat', percentage: 72 },
    { day: 'Sun', percentage: 60 }
  ];

  averageAttendance = Math.round(
    this.attendanceData.reduce(
      (total, item) => total + item.percentage,
      0
    ) / this.attendanceData.length
  );

  // Department distribution
  departmentStats = [
    { name: 'Engineering', count: 35, percentage: 35, color: '#4f46e5' },
    { name: 'Human Resources', count: 15, percentage: 15, color: '#0ea5e9' },
    { name: 'Finance', count: 20, percentage: 20, color: '#10b981' },
    { name: 'Marketing', count: 18, percentage: 18, color: '#f59e0b' },
    { name: 'Operations', count: 12, percentage: 12, color: '#ec4899' }
  ];

  // Recent employee records
  recentEmployees = [
    {
      name: 'Aarav Sharma',
      email: 'aarav.sharma@example.com',
      department: 'Engineering',
      designation: 'Software Developer',
      status: 'Active'
    },
    {
      name: 'Priya Patil',
      email: 'priya.patil@example.com',
      department: 'Human Resources',
      designation: 'HR Executive',
      status: 'Active'
    },
    {
      name: 'Rahul Verma',
      email: 'rahul.verma@example.com',
      department: 'Finance',
      designation: 'Financial Analyst',
      status: 'On Leave'
    },
    {
      name: 'Sneha Kulkarni',
      email: 'sneha.kulkarni@example.com',
      department: 'Marketing',
      designation: 'Marketing Executive',
      status: 'Active'
    },
    {
      name: 'Rohan Deshmukh',
      email: 'rohan.deshmukh@example.com',
      department: 'Engineering',
      designation: 'Frontend Developer',
      status: 'Active'
    }
  ];

  // Generate initials for employee avatars
  getEmployeeInitials(name: string): string {
    return name
      .trim()
      .split(/\s+/)
      .map(part => part.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  }
}
