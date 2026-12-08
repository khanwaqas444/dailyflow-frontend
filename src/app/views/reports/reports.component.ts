
import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';

import { Task, TaskService } from '../../services/task.service';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './reports.component.html',
  styleUrls: ['./reports.component.scss']
})
export class ReportsComponent implements OnInit, OnDestroy {

  tasks: Task[] = [];

  private tasksSubscription?: Subscription;

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.tasksSubscription = this.taskService.tasks$.subscribe(tasks => {
      this.tasks = tasks;
    });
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

  get highPriorityTasks(): number {
    return this.tasks.filter(
      task => task.priority === 'High'
    ).length;
  }

  get mediumPriorityTasks(): number {
    return this.tasks.filter(
      task => task.priority === 'Medium'
    ).length;
  }

  get lowPriorityTasks(): number {
    return this.tasks.filter(
      task => task.priority === 'Low'
    ).length;
  }

  getPriorityPercentage(count: number): number {
    if (this.totalTasks === 0) {
      return 0;
    }

    return (count / this.totalTasks) * 100;
  }

  private getTodayDate(): string {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  }
}
