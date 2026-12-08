
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface TeamMember {
  name: string;
  email: string;
  role: string;
  status: string;
}

@Component({
  selector: 'app-team',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './team.component.html',
  styleUrls: ['./team.component.scss']
})
export class TeamComponent implements OnInit {

  private readonly storageKey = 'dailyflow-team-members';

  showForm = false;

  members: TeamMember[] = [];

  memberForm: TeamMember = this.getEmptyMember();

  ngOnInit(): void {
    this.loadMembers();
  }

  get adminCount(): number {
    return this.members.filter(
      member => member.role === 'Admin'
    ).length;
  }

  get activeCount(): number {
    return this.members.filter(
      member => member.status === 'Active'
    ).length;
  }

  getEmptyMember(): TeamMember {
    return {
      name: '',
      email: '',
      role: 'Member',
      status: 'Active'
    };
  }

  addMember(): void {
    const name = this.memberForm.name.trim();
    const email = this.memberForm.email.trim();

    if (!name || !email) {
      return;
    }

    const emailExists = this.members.some(
      member => member.email.toLowerCase() === email.toLowerCase()
    );

    if (emailExists) {
      alert('A team member with this email already exists.');
      return;
    }

    this.members = [
      ...this.members,
      {
        ...this.memberForm,
        name,
        email
      }
    ];

    this.saveMembers();
    this.cancelForm();
  }

  removeMember(index: number): void {
    const member = this.members[index];

    if (!member) {
      return;
    }

    const confirmed = confirm(
      `Are you sure you want to remove ${member.name}?`
    );

    if (confirmed) {
      this.members = this.members.filter(
        (_, memberIndex) => memberIndex !== index
      );

      this.saveMembers();
    }
  }

  cancelForm(): void {
    this.showForm = false;
    this.memberForm = this.getEmptyMember();
  }

  getInitials(name: string): string {
    return name
      .trim()
      .split(/\s+/)
      .map(part => part.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  }

  private loadMembers(): void {
    const savedMembers = localStorage.getItem(this.storageKey);

    if (savedMembers) {
      try {
        this.members = JSON.parse(savedMembers) as TeamMember[];
      } catch {
        this.members = [];
      }

      return;
    }

    // Initial demo members shown only on first visit
    this.members = [
      {
        name: 'Waqas Khan',
        email: 'waqas@example.com',
        role: 'Admin',
        status: 'Active'
      },
      {
        name: 'Ali Ahmed',
        email: 'ali@example.com',
        role: 'Member',
        status: 'Active'
      },
      {
        name: 'Sara Khan',
        email: 'sara@example.com',
        role: 'Manager',
        status: 'Active'
      }
    ];

    this.saveMembers();
  }

  private saveMembers(): void {
    localStorage.setItem(
      this.storageKey,
      JSON.stringify(this.members)
    );
  }
}
