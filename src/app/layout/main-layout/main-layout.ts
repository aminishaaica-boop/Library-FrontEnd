import { Component, OnInit } from '@angular/core';
import { Router, RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './main-layout.html'
})
export class MainLayout implements OnInit {
  userName = '';
  currentYear = new Date().getFullYear();

  constructor(private router: Router) {}

  ngOnInit(): void {
    // no token means not logged in
    if (!sessionStorage.getItem('token')) {
      this.router.navigate(['/user']);
      return;
    }
    this.userName = sessionStorage.getItem('userName') || '';
  }

  logout(): void {
    sessionStorage.clear();
    this.router.navigate(['/user']);
  }
}