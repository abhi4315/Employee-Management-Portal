
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface ReportEmployee {
  id: number;
  name: string;
  department: string;
  designation: string;
  joiningDate: string;
  status: 'Active' | 'Inactive';
}

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './reports.html',
  styleUrl: './reports.css'
})
export class Reports {

  searchText = '';
  departmentFilter = 'All';
  statusFilter = 'All';

  selectedReport = 'overview';

  departments = ['IT', 'HR', 'Finance', 'Sales', 'Marketing'];

  employees: ReportEmployee[] = [
    { id: 1, name: 'Rahul Sharma', department: 'IT', designation: 'Software Developer', joiningDate: '2024-01-15', status: 'Active' },
    { id: 2, name: 'Priya Patil', department: 'HR', designation: 'HR Manager', joiningDate: '2023-06-10', status: 'Active' },
    { id: 3, name: 'Amit Kulkarni', department: 'Finance', designation: 'Accountant', joiningDate: '2022-09-20', status: 'Inactive' },
    { id: 4, name: 'Sneha Deshmukh', department: 'IT', designation: 'Frontend Developer', joiningDate: '2024-03-05', status: 'Active' },
    { id: 5, name: 'Vikram Singh', department: 'Sales', designation: 'Sales Executive', joiningDate: '2023-11-12', status: 'Active' },
    { id: 6, name: 'Neha Joshi', department: 'HR', designation: 'HR Executive', joiningDate: '2022-12-01', status: 'Inactive' },
    { id: 7, name: 'Rohit Patil', department: 'Marketing', designation: 'Marketing Executive', joiningDate: '2025-02-10', status: 'Active' },
    { id: 8, name: 'Pooja Shah', department: 'IT', designation: 'Backend Developer', joiningDate: '2025-04-18', status: 'Active' },
    { id: 9, name: 'Karan Mehta', department: 'Finance', designation: 'Financial Analyst', joiningDate: '2024-07-22', status: 'Active' },
    { id: 10, name: 'Anjali More', department: 'Sales', designation: 'Sales Manager', joiningDate: '2021-10-05', status: 'Inactive' }
  ];

  get totalEmployees(): number {
    return this.employees.length;
  }

  get activeEmployees(): number {
    return this.employees.filter(e => e.status === 'Active').length;
  }

  get inactiveEmployees(): number {
    return this.employees.filter(e => e.status === 'Inactive').length;
  }

  get filteredEmployees(): ReportEmployee[] {
    const search = this.searchText.toLowerCase().trim();

    return this.employees.filter(employee => {
      const matchesSearch =
        employee.name.toLowerCase().includes(search) ||
        employee.designation.toLowerCase().includes(search);

      const matchesDepartment =
        this.departmentFilter === 'All' ||
        employee.department === this.departmentFilter;

      const matchesStatus =
        this.statusFilter === 'All' ||
        employee.status === this.statusFilter;

      return matchesSearch && matchesDepartment && matchesStatus;
    });
  }

  getDepartmentCount(department: string): number {
    return this.employees.filter(
      e => e.department === department
    ).length;
  }

  getDepartmentPercentage(department: string): number {
    if (!this.totalEmployees) return 0;

    return Math.round(
      (this.getDepartmentCount(department) / this.totalEmployees) * 100
    );
  }

  getActivePercentage(): number {
    if (!this.totalEmployees) return 0;

    return Math.round(
      (this.activeEmployees / this.totalEmployees) * 100
    );
  }

  getInactivePercentage(): number {
    if (!this.totalEmployees) return 0;

    return Math.round(
      (this.inactiveEmployees / this.totalEmployees) * 100
    );
  }

  getJoiningCount(month: number, year: number): number {
    return this.employees.filter(employee => {
      const date = new Date(employee.joiningDate + 'T00:00:00');

      return date.getMonth() === month &&
        date.getFullYear() === year;
    }).length;
  }

  exportCSV(): void {
    const headers = [
      'Employee ID',
      'Employee Name',
      'Department',
      'Designation',
      'Joining Date',
      'Status'
    ];

    const rows = this.filteredEmployees.map(employee => [
      employee.id,
      employee.name,
      employee.department,
      employee.designation,
      employee.joiningDate,
      employee.status
    ]);

    const csv = [
      headers,
      ...rows
    ].map(row =>
      row.map(value =>
        `"${String(value).replace(/"/g, '""')}"`
      ).join(',')
    ).join('\r\n');

    const blob = new Blob(
      ['\uFEFF' + csv],
      { type: 'text/csv;charset=utf-8;' }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = 'employee-report.csv';
    link.click();

    URL.revokeObjectURL(url);
  }

  printReport(): void {
    window.print();
  }
}
