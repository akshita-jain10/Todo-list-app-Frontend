import { Component, OnInit } from '@angular/core';
import { AdminService } from '../../services/admin.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  listOfEmployees: any = [];
  listOfTasks: any[] = [];
  viewMode: 'grid' | 'list' = 'grid';
  searchForm!: FormGroup;
  currentPage: number = 0;
  totalPages: number = 0;
  pageSize: number = 6;

  constructor(
    private service: AdminService,
    private snackBar: MatSnackBar,
    private fb: FormBuilder
  ) {
    this.searchForm = this.fb.group({
      title: [null]
    });
  }

  ngOnInit() {
    this.getUsers();
    this.getTasks();
  }

  getUsers() {
    this.service.getUsers().subscribe((res) => {
      this.listOfEmployees = res;
      console.log('Users loaded:', res);
    });
  }

  getTasks(page: number = 0) {
    this.service.getAllTasks(page, this.pageSize).subscribe((res) => {
      console.log('Pagination response:', res);

      this.listOfTasks = res.content || [];
      this.totalPages = res.totalPages || 0;
      this.currentPage = page;

      this.listOfTasks.forEach(task => {
        if (this.isUrgent(task.dueDate) && !task.alertSent) {
          this.sendAlertEmail(task);
        }
      });
    });
  }

  sendAlertEmail(task: any) {
    const userEmail = task.userEmail;

  }

  getDaysUntilDue(dueDate: string): number {
    if (!dueDate) return 999;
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
      return `Overdue by ${Math.abs(days)} day${Math.abs(days) !== 1 ? 's' : ''}`;
    } else if (days === 0) {
      return 'Due today!';
    } else if (days === 1) {
      return 'Due tomorrow!';
    } else {
      return `Due in ${days} days`;
    }
  }

  getUrgencyLevel(dueDate: string): string {
    const days = this.getDaysUntilDue(dueDate);
    if (days < 0) return 'overdue';
    if (days === 0) return 'today';
    if (days <= 2) return 'urgent';
    return 'normal';
  }

  nextPage() {
    if (this.currentPage + 1 < this.totalPages) {
      this.getTasks(this.currentPage + 1);
    }
  }

  prevPage() {
    if (this.currentPage > 0) {
      this.getTasks(this.currentPage - 1);
    }
  }

  deleteTask(id: string) {
    this.service.deleteTask(id).subscribe(() => {
      this.snackBar.open("Task deleted successfully", "close", { duration: 5000 });
      this.getTasks(this.currentPage);
    });
  }

  searchTask() {
    const title = this.searchForm.get('title')!.value;
    if (!title || title.trim() === '') {
      this.getTasks(this.currentPage);
      return;
    }

    this.service.searchTask(title).subscribe(
      (res) => {
        this.listOfTasks = res;
        this.totalPages = 0;
      },
      (error) => {
        console.error('Search error:', error);
        this.snackBar.open("Error searching tasks", "close", { duration: 5000 });
      }
    );
  }
}