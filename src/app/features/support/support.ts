
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface SupportTicket {
  id: number;
  subject: string;
  category: string;
  priority: string;
  description: string;
  status: string;
  createdAt: string;
}

@Component({
  selector: 'app-support',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './support.html',
  styleUrl: './support.css'
})
export class Support {

  searchText = '';

  ticketSubject = '';
  category = '';
  priority = 'Medium';
  description = '';

  tickets: SupportTicket[] = [
    {
      id: 1001,
      subject: 'Unable to access employee dashboard',
      category: 'Technical Issue',
      priority: 'High',
      description: 'Dashboard is not loading properly.',
      status: 'Open',
      createdAt: '2026-11-25'
    },
    {
      id: 1002,
      subject: 'Profile information update',
      category: 'Account Issue',
      priority: 'Medium',
      description: 'Need to update profile details.',
      status: 'In Progress',
      createdAt: '2026-11-26'
    },
    {
      id: 1003,
      subject: 'Attendance correction',
      category: 'Attendance',
      priority: 'Low',
      description: 'Attendance record needs correction.',
      status: 'Resolved',
      createdAt: '2026-11-27'
    }
  ];

  get filteredTickets(): SupportTicket[] {
    const search = this.searchText.toLowerCase().trim();

    return this.tickets.filter(ticket =>
      ticket.subject.toLowerCase().includes(search) ||
      ticket.category.toLowerCase().includes(search) ||
      ticket.status.toLowerCase().includes(search)
    );
  }

  get openTickets(): number {
    return this.tickets.filter(t => t.status === 'Open').length;
  }

  get inProgressTickets(): number {
    return this.tickets.filter(t => t.status === 'In Progress').length;
  }

  get resolvedTickets(): number {
    return this.tickets.filter(t => t.status === 'Resolved').length;
  }

  submitTicket(): void {
    if (
      !this.ticketSubject.trim() ||
      !this.category ||
      !this.description.trim()
    ) {
      alert('Please fill in all required fields.');
      return;
    }

    const newTicket: SupportTicket = {
      id: this.tickets.length
        ? Math.max(...this.tickets.map(t => t.id)) + 1
        : 1001,
      subject: this.ticketSubject.trim(),
      category: this.category,
      priority: this.priority,
      description: this.description.trim(),
      status: 'Open',
      createdAt: new Date().toISOString().split('T')[0]
    };

    this.tickets.unshift(newTicket);

    this.ticketSubject = '';
    this.category = '';
    this.priority = 'Medium';
    this.description = '';

    alert('Support ticket submitted successfully!');
  }
}
