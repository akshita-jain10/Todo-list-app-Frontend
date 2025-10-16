import { Component } from '@angular/core';
import { StorageService } from './auth/services/storage/storage.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  isEmployeeLoggedIn: boolean = StorageService.isEmployeeLoggedIn();
  isAdminLoggedIn: boolean = StorageService.isAdminLoggedIn();
  employeeName: string = '';

  constructor(private router: Router) {}

  ngOnInit() {
    this.updateUserState();
    this.router.events.subscribe(event => {
      this.updateUserState();
    });
  }

  updateUserState() {
  this.isEmployeeLoggedIn = StorageService.isEmployeeLoggedIn();
  this.isAdminLoggedIn = StorageService.isAdminLoggedIn();
  
  if (this.isEmployeeLoggedIn) {
    const user = StorageService.getUser();
    // Extract name from email (part before @)
    const email = user?.email || '';
    this.employeeName = email.split('@')[0] || 'Employee';
  }
}

  logout() {
    StorageService.logout();
    this.router.navigateByUrl("/login");
  }
}
