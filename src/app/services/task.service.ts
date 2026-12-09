
import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

import { AuthService } from './auth.service';

export interface Task {
  id: number;
  title: string;
  description: string;
  priority: string;
  dueDate: string;
  completed: boolean;
  userId?: number;
}

interface TaskApiResponse {
  id: number;
  title: string;
  description: string;
  priority: string;
  dueDate: string | null;
  status?: string;
  completed?: boolean;
  userId?: number | null;
}

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private readonly apiUrl = 'https://api-gateway-27wn.onrender.com/api/v1/tasks';

  private tasksSubject = new BehaviorSubject<Task[]>([]);
  tasks$ = this.tasksSubject.asObservable();

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  // GET CURRENT USER ID
  private getCurrentUserId(): number | null {

    const user = this.authService.getCurrentUser();

    if (user?.userId == null) {
      return null;
    }

    const id = Number(user.userId);

    return Number.isFinite(id) ? id : null;
  }

  // MAP BACKEND RESPONSE TO FRONTEND TASK
  private mapTask(response: TaskApiResponse): Task {

    const status = (response.status || '').toUpperCase();

    return {
      id: response.id,
      title: response.title || '',
      description: response.description || '',
      priority: response.priority || 'MEDIUM',
      dueDate: response.dueDate
        ? response.dueDate.substring(0, 10)
        : '',
      completed:
        response.completed === true ||
        status === 'COMPLETED',
      userId: response.userId != null
        ? Number(response.userId)
        : undefined
    };
  }

  // PREPARE REQUEST
  private createRequest(task: Partial<Task>, userId: number) {

    return {
      title: task.title,
      description: task.description || '',
      priority: task.priority || 'MEDIUM',
      dueDate: task.dueDate
        ? `${task.dueDate.substring(0, 10)}T00:00:00`
        : null,
      userId
    };
  }

  // LOAD TASKS FROM BACKEND
  loadTasks(): void {

    const userId = this.getCurrentUserId();

    if (userId === null) {
      console.error('User ID not found. Please login again.');
      this.tasksSubject.next([]);
      return;
    }

    this.http.get<TaskApiResponse[]>(this.apiUrl).subscribe({

      next: (response) => {

        if (!Array.isArray(response)) {
          console.error('Invalid task response:', response);
          this.tasksSubject.next([]);
          return;
        }

        const mappedTasks = response.map(task =>
          this.mapTask(task)
        );

        // Show only logged-in user's tasks
        const userTasks = mappedTasks.filter(task =>
          task.userId === userId
        );

        this.tasksSubject.next(userTasks);

        console.log('Current User ID:', userId);
        console.log('Backend Response:', response);
        console.log('Loaded Tasks:', userTasks);
      },

      error: (error) => {
        console.error('Failed to load tasks:', error);
      }
    });
  }

  // GET CURRENT TASKS
  getTasks(): Task[] {
    return this.tasksSubject.value;
  }

  // CREATE TASK
  addTask(task: Omit<Task, 'id'>): void {

    const userId = this.getCurrentUserId();

    if (userId === null) {
      console.error('Cannot create task: User ID not found.');
      return;
    }

    const request = this.createRequest(task, userId);

    this.http.post<TaskApiResponse>(
      this.apiUrl,
      request
    ).subscribe({

      next: () => {

        console.log('Task created successfully');

        // Reload tasks from backend
        this.loadTasks();
      },

      error: (error) => {
        console.error('Failed to create task:', error);
        console.error('Backend response:', error.error);
      }
    });
  }

  // UPDATE TASK
  updateTask(updatedTask: Task): void {

    const userId = this.getCurrentUserId();

    if (userId === null) {
      console.error('Cannot update task: User ID not found.');
      return;
    }

    const request = this.createRequest(updatedTask, userId);

    this.http.put<TaskApiResponse>(
      `${this.apiUrl}/${updatedTask.id}`,
      request
    ).subscribe({

      next: () => {

        console.log('Task updated successfully:', updatedTask.id);

        // Reload updated tasks from backend
        this.loadTasks();
      },

      error: (error) => {
        console.error('Failed to update task:', error);
        console.error('Backend response:', error.error);
      }
    });
  }

  // COMPLETE / MARK AS PENDING
  toggleTask(taskId: number): void {

    const task = this.getTasks().find(
      item => item.id === taskId
    );

    if (!task) {
      console.error('Task not found:', taskId);
      return;
    }

    const newStatus = task.completed
      ? 'PENDING'
      : 'COMPLETED';

    const params = new HttpParams().set('status', newStatus);

    this.http.patch<TaskApiResponse>(
      `${this.apiUrl}/${taskId}/status`,
      null,
      { params }
    ).subscribe({

      next: () => {

        console.log('Task status updated:', taskId);

        // Reload tasks from backend
        this.loadTasks();
      },

      error: (error) => {
        console.error('Failed to update task status:', error);
        console.error('Backend response:', error.error);
      }
    });
  }

  // DELETE TASK
  deleteTask(taskId: number): void {

    this.http.delete<void>(
      `${this.apiUrl}/${taskId}`
    ).subscribe({

      next: () => {

        console.log('Task deleted:', taskId);

        // Reload tasks from backend
        this.loadTasks();
      },

      error: (error) => {
        console.error('Failed to delete task:', error);
        console.error('Backend response:', error.error);
      }
    });
  }
}
