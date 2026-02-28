import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {

  role: string | null = '';

  constructor(private router: Router) {}

  ngOnInit() {
    this.role = localStorage.getItem('role');

    if (!this.role) {
      this.router.navigate(['/']);
    }
  }

  logout() {
    localStorage.clear();
    this.router.navigate(['/']);
  }

}