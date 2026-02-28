import { Injectable } from '@angular/core';
import { Task } from '../models/task.model';

@Injectable({
  providedIn: 'root',
})
export class TaskService {

  private tasks: Task[] = [];

  getTasks(): Task[] {
    return this.tasks;
  }

  addTask(task: Task) {
    this.tasks.push(task);
  }

  updateStatus(id: number, newStatus: 'Pending' | 'In Progress' | 'Completed') {
    const task = this.tasks.find(t => t.id === id);
    if (task) {
      task.status = newStatus;
    }
  }
}