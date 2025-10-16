import { Component, OnInit } from '@angular/core';
import { StorageService } from '../../../../auth/services/storage/storage.service';

@Component({
  selector: 'app-employee-profile',
  templateUrl: './employee-profile.component.html',
  styleUrls: ['./employee-profile.component.css']
})
export class EmployeeProfileComponent implements OnInit {
  showProfile = false;
  employee = {
    name: '',
    email: '',
    role: '',
    employeeId: '',
    joinDate: 'N/A',
    department: 'Employee',
    phone: 'N/A',
    location: 'N/A',
    profilePicture: ''
  };
ngOnInit(){
  this.loadEmployeeData();
}
loadEmployeeData() {
  const user = StorageService.getUser();
  if(user){
    this.employee.employeeId = user.id || 'N/A';
    this.employee.email = user.email || 'N/A';
    this.employee.role = user.role || 'EMPLOYEE';
this.employee.name = user.email ? user.email.split('@')[0] : 'Employee'; 
this.employee.profilePicture = `https://api.dicebear.com/7.x/avataaars/svg?seed=${this.employee.name}`;
  }
}
toggleProfile() {
  this.showProfile = !this.showProfile
}
closeProfile() {
  this.showProfile = false;
}
}
