
import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';

import { Task, TaskService } from '../../services/task.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, DatePipe, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit, OnDestroy {

  tasks: Task[] = [];

  today = new Date();

  private tasksSubscription?: Subscription;

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {

    // Subscribe to task updates
    this.tasksSubscription = this.taskService.tasks$.subscribe(tasks => {
      this.tasks = tasks;
    });

    // Load fresh tasks after page initialization
    this.taskService.loadTasks();
  }

  ngOnDestroy(): void {
    this.tasksSubscription?.unsubscribe();
  }

  get totalTasks(): number {
    return this.tasks.length;
  }

  get completedTasks(): number {
    return this.tasks.filter(task => task.completed).length;
  }

  get pendingTasks(): number {
    return this.tasks.filter(task => !task.completed).length;
  }

  get overdueTasks(): number {

    const today = this.getTodayDate();

    return this.tasks.filter(task =>
      !task.completed &&
      task.dueDate !== '' &&
      task.dueDate < today
    ).length;
  }

  get completionRate(): number {

    if (this.totalTasks === 0) {
      return 0;
    }

    return Math.round(
      (this.completedTasks / this.totalTasks) * 100
    );
  }

  get upcomingTasks(): Task[] {

    const today = this.getTodayDate();

    return this.tasks
      .filter(task =>
        !task.completed &&
        task.dueDate !== '' &&
        task.dueDate >= today
      )
      .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
      .slice(0, 5);
  }

  private getTodayDate(): string {

    const year = this.today.getFullYear();
    const month = String(this.today.getMonth() + 1).padStart(2, '0');
    const day = String(this.today.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  }
}
