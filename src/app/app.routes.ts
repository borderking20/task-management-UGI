import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { Dashboard } from './components/dashboard/dashboard';
import { TaskList } from './components/task-list/task-list';
import { CreateTask } from './components/create-task/create-task';

export const routes: Routes = [
  { path: '', component: Login },
  { path: 'dashboard', component: Dashboard },
  { path: 'tasks', component: TaskList },
  { path: 'create-task', component: CreateTask }
];