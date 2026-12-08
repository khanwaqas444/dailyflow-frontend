
import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';

import { Task, TaskService } from '../../services/task.service';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tasks.component.html',
  styleUrls: ['./tasks.component.scss'],
})
export class TasksComponent implements OnInit, OnDestroy {

  showForm = false;
  editingTaskId: number | null = null;

  tasks: Task[] = [];

  taskForm: Omit<Task, 'id'> = this.getEmptyTask();

  searchTerm = '';
  priorityFilter = 'All';
  statusFilter = 'All';
  sortBy = 'Newest';

  private tasksSubscription?: Subscription;

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {

    // Subscribe first so no task updates are missed
    this.tasksSubscription = this.taskService.tasks$.subscribe(tasks => {
      this.tasks = [...tasks];
    });

    // Fetch latest tasks whenever Tasks page opens
    this.refreshTasks();
  }

  ngOnDestroy(): void {
    this.tasksSubscription?.unsubscribe();
  }

  refreshTasks(): void {
    this.taskService.loadTasks();
  }

  getCurrentUserId(): number | null {

    const userData = localStorage.getItem('dailyflow-user');

    if (!userData) {
      console.error('User data not found');
      return null;
    }

    try {
      const user = JSON.parse(userData);

      const userId = Number(
        user.userId ?? user.id ?? user.user?.userId ?? user.user?.id
      );

      if (!Number.isInteger(userId) || userId <= 0) {
        console.error('Invalid user ID:', user);
        return null;
      }

      return userId;

    } catch (error) {
      console.error('Error reading user data:', error);
      return null;
    }
  }

  get completedCount(): number {
    return this.tasks.filter(task => task.completed).length;
  }

  get pendingCount(): number {
    return this.tasks.filter(task => !task.completed).length;
  }

  getTodayDate(): string {

    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  }

  isOverdue(task: Task): boolean {

    return (
      !!task.dueDate &&
      !task.completed &&
      task.dueDate.substring(0, 10) < this.getTodayDate()
    );
  }

  get filteredTasks(): Task[] {

    const search = this.searchTerm.toLowerCase().trim();

    const filtered = this.tasks.filter(task => {

      const matchesSearch =
        task.title.toLowerCase().includes(search) ||
        (task.description || '').toLowerCase().includes(search);

      const matchesPriority =
        this.priorityFilter === 'All' ||
        task.priority.toLowerCase() === this.priorityFilter.toLowerCase();

      const matchesStatus =
        this.statusFilter === 'All' ||
        (this.statusFilter === 'Completed' && task.completed) ||
        (this.statusFilter === 'Pending' && !task.completed);

      return matchesSearch && matchesPriority && matchesStatus;
    });

    return filtered.sort((a, b) => {

      if (this.sortBy === 'Due Date') {

        if (!a.dueDate && !b.dueDate) return 0;
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;

        return new Date(a.dueDate).getTime() -
          new Date(b.dueDate).getTime();
      }

      if (this.sortBy === 'Priority') {

        const priorityOrder: Record<string, number> = {
          HIGH: 1,
          MEDIUM: 2,
          LOW: 3,
        };

        return (
          (priorityOrder[a.priority.toUpperCase()] ?? 4) -
          (priorityOrder[b.priority.toUpperCase()] ?? 4)
        );
      }

      return b.id - a.id;
    });
  }

  getEmptyTask(): Omit<Task, 'id'> {

    return {
      title: '',
      description: '',
      priority: 'Medium',
      dueDate: '',
      completed: false,
      userId: this.getCurrentUserId() ?? undefined,
    };
  }

  saveTask(): void {

    if (!this.taskForm.title.trim()) {
      alert('Please enter task title');
      return;
    }

    const userId = this.getCurrentUserId();

    if (!userId) {
      alert('User ID not found. Please login again.');
      return;
    }

    if (this.editingTaskId !== null) {

      const existingTask = this.tasks.find(
        task => task.id === this.editingTaskId
      );

      if (!existingTask) {
        alert('Task not found');
        return;
      }

      this.taskService.updateTask({
        ...this.taskForm,
        id: this.editingTaskId,
        userId: existingTask.userId ?? userId,
      });

    } else {

      this.taskService.addTask({
        ...this.taskForm,
        userId,
      });
    }

    this.cancelForm();
  }

  editTask(index: number): void {

    const task = this.filteredTasks[index];

    if (!task) return;

    this.editingTaskId = task.id;

    this.taskForm = {
      title: task.title,
      description: task.description,
      priority: task.priority,
      dueDate: task.dueDate
        ? task.dueDate.substring(0, 10)
        : '',
      completed: task.completed,
      userId: task.userId,
    };

    this.showForm = true;
  }

  deleteTask(index: number): void {

    const task = this.filteredTasks[index];

    if (!task) return;

    const confirmed = confirm(
      'Are you sure you want to delete this task?'
    );

    if (confirmed) {

      this.taskService.deleteTask(task.id);

      if (this.editingTaskId === task.id) {
        this.cancelForm();
      }
    }
  }

  toggleComplete(index: number): void {

    const task = this.filteredTasks[index];

    if (task) {
      this.taskService.toggleTask(task.id);
    }
  }

  openAddForm(): void {

    this.editingTaskId = null;
    this.taskForm = this.getEmptyTask();
    this.showForm = true;
  }

  cancelForm(): void {

    this.showForm = false;
    this.editingTaskId = null;
    this.taskForm = this.getEmptyTask();
  }
}
