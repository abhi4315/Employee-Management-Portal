
import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';

interface Employee {
  id: number;
  name: string;
  email: string;
  phone: string;
  department: string;
  designation: string;
  joiningDate: string;
  status: 'Active' | 'Inactive';
}

@Component({
  selector: 'app-employees',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './employees.html',
  styleUrl: './employees.css'
})
export class Employees implements OnInit, OnDestroy {

  searchText = '';
  departmentFilter = 'All';
  statusFilter = 'All';

  isModalOpen = false;
  isEditMode = false;

  private routeSubscription?: Subscription;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.routeSubscription = this.route.queryParamMap.subscribe(params => {
      this.searchText = params.get('search') ?? '';

      // Reset filters when a new navbar search is received
      this.departmentFilter = 'All';
      this.statusFilter = 'All';
    });
  }

  ngOnDestroy(): void {
    this.routeSubscription?.unsubscribe();
  }

  employees: Employee[] = [
    {
      id: 1,
      name: 'Rahul Sharma',
      email: 'rahul@gmail.com',
      phone: '9876543210',
      department: 'IT',
      designation: 'Software Developer',
      joiningDate: '2024-01-15',
      status: 'Active'
    },
    {
      id: 2,
      name: 'Priya Patil',
      email: 'priya@gmail.com',
      phone: '9876543211',
      department: 'HR',
      designation: 'HR Manager',
      joiningDate: '2023-06-10',
      status: 'Active'
    },
    {
      id: 3,
      name: 'Amit Kulkarni',
      email: 'amit@gmail.com',
      phone: '9876543212',
      department: 'Finance',
      designation: 'Accountant',
      joiningDate: '2022-09-20',
      status: 'Inactive'
    },
    {
      id: 4,
      name: 'Sneha Deshmukh',
      email: 'sneha@gmail.com',
      phone: '9876543213',
      department: 'IT',
      designation: 'Frontend Developer',
      joiningDate: '2024-03-05',
      status: 'Active'
    },
    {
      id: 5,
      name: 'Vikram Singh',
      email: 'vikram@gmail.com',
      phone: '9876543214',
      department: 'Sales',
      designation: 'Sales Executive',
      joiningDate: '2023-11-12',
      status: 'Active'
    },
    {
      id: 6,
      name: 'Neha Joshi',
      email: 'neha@gmail.com',
      phone: '9876543215',
      department: 'HR',
      designation: 'HR Executive',
      joiningDate: '2022-12-01',
      status: 'Inactive'
    }
  ];

  formEmployee: Employee = this.getEmptyEmployee();

  departments = ['IT', 'HR', 'Finance', 'Sales', 'Marketing'];

  get filteredEmployees(): Employee[] {
    return this.employees.filter(employee => {
      const search = this.searchText.toLowerCase().trim();

      const matchesSearch =
        employee.name.toLowerCase().includes(search) ||
        employee.email.toLowerCase().includes(search) ||
        employee.department.toLowerCase().includes(search);

      const matchesDepartment =
        this.departmentFilter === 'All' ||
        employee.department === this.departmentFilter;

      const matchesStatus =
        this.statusFilter === 'All' ||
        employee.status === this.statusFilter;

      return matchesSearch && matchesDepartment && matchesStatus;
    });
  }

  get activeCount(): number {
    return this.employees.filter(e => e.status === 'Active').length;
  }

  get inactiveCount(): number {
    return this.employees.filter(e => e.status === 'Inactive').length;
  }

  getEmptyEmployee(): Employee {
    return {
      id: 0,
      name: '',
      email: '',
      phone: '',
      department: 'IT',
      designation: '',
      joiningDate: '',
      status: 'Active'
    };
  }

  openAddModal(): void {
    this.isEditMode = false;
    this.formEmployee = this.getEmptyEmployee();
    this.isModalOpen = true;
  }

  openEditModal(employee: Employee): void {
    this.isEditMode = true;
    this.formEmployee = { ...employee };
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
  }

  saveEmployee(): void {
    if (
      !this.formEmployee.name.trim() ||
      !this.formEmployee.email.trim() ||
      !this.formEmployee.phone.trim() ||
      !this.formEmployee.designation.trim() ||
      !this.formEmployee.joiningDate
    ) {
      alert('Please fill all required fields.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.formEmployee.email)) {
      alert('Please enter a valid email address.');
      return;
    }

    if (!/^\d{10}$/.test(this.formEmployee.phone)) {
      alert('Please enter a valid 10-digit phone number.');
      return;
    }

    if (this.isEditMode) {
      const index = this.employees.findIndex(
        e => e.id === this.formEmployee.id
      );

      if (index !== -1) {
        this.employees[index] = { ...this.formEmployee };
      }
    } else {
      const newEmployee = {
        ...this.formEmployee,
        id: this.employees.length
          ? Math.max(...this.employees.map(e => e.id)) + 1
          : 1
      };

      this.employees.unshift(newEmployee);
    }

    this.closeModal();
  }

  deleteEmployee(id: number): void {
    const confirmed = confirm(
      'Are you sure you want to delete this employee?'
    );

    if (confirmed) {
      this.employees = this.employees.filter(e => e.id !== id);
    }
  }
}
