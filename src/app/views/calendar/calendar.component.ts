
import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';

import { Task, TaskService } from '../../services/task.service';

interface CalendarTask {
  title: string;
  priority: string;
  completed: boolean;
}

interface CalendarDay {
  date: number;
  currentMonth: boolean;
  isToday: boolean;
  tasks: CalendarTask[];
}

@Component({
  selector: 'app-calendar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './calendar.component.html',
  styleUrls: ['./calendar.component.scss']
})
export class CalendarComponent implements OnInit, OnDestroy {

  today = new Date();

  currentDate = new Date(
    this.today.getFullYear(),
    this.today.getMonth(),
    1
  );

  weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  calendarDays: CalendarDay[] = [];

  private tasks: Task[] = [];
  private tasksSubscription?: Subscription;

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.tasksSubscription = this.taskService.tasks$.subscribe(tasks => {
      this.tasks = tasks;
      this.generateCalendar();
    });
  }

  ngOnDestroy(): void {
    this.tasksSubscription?.unsubscribe();
  }

  get monthYear(): string {
    return this.currentDate.toLocaleDateString('en-US', {
      month: 'long',
      year: 'numeric'
    });
  }

  previousMonth(): void {
    this.currentDate = new Date(
      this.currentDate.getFullYear(),
      this.currentDate.getMonth() - 1,
      1
    );

    this.generateCalendar();
  }

  nextMonth(): void {
    this.currentDate = new Date(
      this.currentDate.getFullYear(),
      this.currentDate.getMonth() + 1,
      1
    );

    this.generateCalendar();
  }

  goToToday(): void {
    this.currentDate = new Date(
      this.today.getFullYear(),
      this.today.getMonth(),
      1
    );

    this.generateCalendar();
  }

  generateCalendar(): void {
    const year = this.currentDate.getFullYear();
    const month = this.currentDate.getMonth();

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPreviousMonth = new Date(year, month, 0).getDate();

    const totalCells =
      Math.ceil((firstDay + daysInMonth) / 7) * 7;

    this.calendarDays = [];

    for (let i = 0; i < totalCells; i++) {
      let date: number;
      let cellDate: Date;
      let currentMonth = true;

      if (i < firstDay) {
        date = daysInPreviousMonth - firstDay + i + 1;
        cellDate = new Date(year, month - 1, date);
        currentMonth = false;
      } else if (i >= firstDay + daysInMonth) {
        date = i - firstDay - daysInMonth + 1;
        cellDate = new Date(year, month + 1, date);
        currentMonth = false;
      } else {
        date = i - firstDay + 1;
        cellDate = new Date(year, month, date);
      }

      const dateString = [
        cellDate.getFullYear(),
        String(cellDate.getMonth() + 1).padStart(2, '0'),
        String(cellDate.getDate()).padStart(2, '0')
      ].join('-');

      const isToday =
        cellDate.getFullYear() === this.today.getFullYear() &&
        cellDate.getMonth() === this.today.getMonth() &&
        cellDate.getDate() === this.today.getDate();

      const dayTasks: CalendarTask[] = this.tasks
        .filter(task => task.dueDate === dateString)
        .map(task => ({
          title: task.title,
          priority: task.priority,
          completed: task.completed
        }));

      this.calendarDays.push({
        date,
        currentMonth,
        isToday,
        tasks: dayTasks
      });
    }
  }
}
