
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Department {
  id: number;
  name: string;
  description: string;
  departmentHead: string;
  employeeCount: number;
  createdDate: string;
  status: 'Active' | 'Inactive';
}

@Component({
  selector: 'app-departments',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './departments.html',
  styleUrl: './departments.css'
})
export class Departments {

  searchText = '';
  statusFilter = 'All';

  isModalOpen = false;
  isEditMode = false;

  departments: Department[] = [
    {
      id: 1,
      name: 'IT',
      description: 'Information Technology',
      departmentHead: 'Rahul Sharma',
      employeeCount: 25,
      createdDate: '2022-01-10',
      status: 'Active'
    },
    {
      id: 2,
      name: 'HR',
      description: 'Human Resources',
      departmentHead: 'Priya Patil',
      employeeCount: 12,
      createdDate: '2022-03-15',
      status: 'Active'
    },
    {
      id: 3,
      name: 'Finance',
      description: 'Finance and Accounting',
      departmentHead: 'Amit Kulkarni',
      employeeCount: 10,
      createdDate: '2022-05-20',
      status: 'Active'
    },
    {
      id: 4,
      name: 'Sales',
      description: 'Sales and Business Development',
      departmentHead: 'Vikram Singh',
      employeeCount: 18,
      createdDate: '2023-01-12',
      status: 'Active'
    },
    {
      id: 5,
      name: 'Marketing',
      description: 'Marketing and Advertising',
      departmentHead: 'Sneha Deshmukh',
      employeeCount: 8,
      createdDate: '2023-06-01',
      status: 'Inactive'
    }
  ];

  formDepartment: Department = this.getEmptyDepartment();

  get filteredDepartments(): Department[] {
    return this.departments.filter(department => {
      const search = this.searchText.toLowerCase().trim();

      const matchesSearch =
        department.name.toLowerCase().includes(search) ||
        department.description.toLowerCase().includes(search) ||
        department.departmentHead.toLowerCase().includes(search);

      const matchesStatus =
        this.statusFilter === 'All' ||
        department.status === this.statusFilter;

      return matchesSearch && matchesStatus;
    });
  }

  get activeCount(): number {
    return this.departments.filter(d => d.status === 'Active').length;
  }

  get inactiveCount(): number {
    return this.departments.filter(d => d.status === 'Inactive').length;
  }

  get totalEmployees(): number {
    return this.departments.reduce(
      (total, department) => total + department.employeeCount,
      0
    );
  }

  getEmptyDepartment(): Department {
    return {
      id: 0,
      name: '',
      description: '',
      departmentHead: '',
      employeeCount: 0,
      createdDate: new Date().toISOString().split('T')[0],
      status: 'Active'
    };
  }

  openAddModal(): void {
    this.isEditMode = false;
    this.formDepartment = this.getEmptyDepartment();
    this.isModalOpen = true;
  }

  openEditModal(department: Department): void {
    this.isEditMode = true;
    this.formDepartment = { ...department };
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
  }

  saveDepartment(): void {
    if (
      !this.formDepartment.name.trim() ||
      !this.formDepartment.description.trim() ||
      !this.formDepartment.departmentHead.trim()
    ) {
      alert('Please fill all required fields.');
      return;
    }

    const duplicate = this.departments.some(d =>
      d.name.toLowerCase() === this.formDepartment.name.trim().toLowerCase() &&
      d.id !== this.formDepartment.id
    );

    if (duplicate) {
      alert('Department already exists.');
      return;
    }

    if (this.isEditMode) {
      const index = this.departments.findIndex(
        d => d.id === this.formDepartment.id
      );

      if (index !== -1) {
        this.departments[index] = { ...this.formDepartment };
      }
    } else {
      const newDepartment = {
        ...this.formDepartment,
        id: this.departments.length
          ? Math.max(...this.departments.map(d => d.id)) + 1
          : 1
      };

      this.departments.unshift(newDepartment);
    }

    this.closeModal();
  }

  deleteDepartment(id: number): void {
    const confirmed = confirm(
      'Are you sure you want to delete this department?'
    );

    if (confirmed) {
      this.departments = this.departments.filter(d => d.id !== id);
    }
  }
}
