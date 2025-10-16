import { Component } from '@angular/core';
import { EmployeeService } from '../../services/employee.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
  listOfTask: any = [];
  
  // NEW: Image modal property
  selectedImage: string | null = null;
  
  constructor(
    private service: EmployeeService,
    private snackBar: MatSnackBar 
  ) {
    this.getTasks();
  }

  getTasks() {
    this.service.getEmployeeTasksById().subscribe((res) => {
      console.log(res);
      this.listOfTask = res;
    });
  }

  updateStatus(id: string, status: string) {
    this.service.updateStatus(id, status).subscribe((res) => {
      if (res.id != null) {
        this.snackBar.open("Task Updated Successfully", "Close", { duration: 5000 });
        this.getTasks(); 
      } else {
        this.snackBar.open("Getting error while updating task", "Close", { duration: 5000 });
      }
    });
  }

  getDaysUntilDue(dueDate: string): number {
    const due = new Date(dueDate);
    const today = new Date();
    due.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  }

  shouldShowAlert(dueDate: string): boolean {
    const daysUntil = this.getDaysUntilDue(dueDate);
    return daysUntil <= 1;
  }

  isUrgent(dueDate: string): boolean {
    return this.getDaysUntilDue(dueDate) <= 2;
  }

  isOverdue(dueDate: string): boolean {
    return this.getDaysUntilDue(dueDate) < 0;
  }

  getAlertMessage(dueDate: string): string {
    const days = this.getDaysUntilDue(dueDate);
    if (days < 0) {
      return `Overdue by ${Math.abs(days)} day`;
    } else if (days === 0) {
      return 'Due today!';
    } else if (days === 1) {
      return 'Due tomorrow!';
    } else {
      return `Due by ${Math.abs(days)} day`;
    }
  }

  getUrgencyLevel(dueDate: string): string {
    const days = this.getDaysUntilDue(dueDate);
    if (days < 0) return 'overdue';
    if (days === 0) return 'today';
    if (days <= 2) return 'urgent';
    return 'normal';
  }

  isTaskCompleted(status: any): boolean {
    if (!status) return false;
    const statusStr = typeof status === 'string' ? status : status.toString();
    return statusStr.toLowerCase() === 'completed';
  }

  // NEW: Image modal methods
  openImageModal(imageUrl: string) {
    this.selectedImage = 'http://localhost:8080' + imageUrl;
  }

  closeImageModal() {
    this.selectedImage = null;
  }
}