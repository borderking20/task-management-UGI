import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  email: string = '';
  password: string = '';

  constructor(private router: Router) {}

  onLogin() {
    //temproary data 
    if (this.email === 'admin@test.com') {
      this.router.navigate(['/dashboard']);
    }
      else if (this.email === 'manager@test.com') {
    localStorage.setItem('role', 'Manager');
    this.router.navigate(['/dashboard']);
  } 
  else if (this.email === 'employee@test.com') {
    localStorage.setItem('role', 'Employee');
    this.router.navigate(['/dashboard']);
  } 
  else {
    alert('Invalid user');
  }
  }

}