import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-view-task-details',
  templateUrl: './view-task-details.component.html',
  styleUrls: ['./view-task-details.component.css']
})
export class ViewTaskDetailsComponent implements OnInit {
  taskId!: string;
  taskData: any;
  commentForm!: FormGroup;
  comments: any;

  constructor(
    private service: EmployeeService,
    private activatedRoute: ActivatedRoute,
    private fb: FormBuilder,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.taskId = this.activatedRoute.snapshot.params['id'];
    this.getTaskById();
    this.getComments();
    this.commentForm = this.fb.group({
      content: [null, Validators.required]
    });
  }

  getTaskById() {
    this.service.getTaskById(this.taskId).subscribe((res) => {
      this.taskData = res;
      console.log('Employee task data with attachment:', this.taskData);
    });
  }

  getComments() {
    this.service.getCommentsByTask(this.taskId).subscribe((res) => {
      this.comments = res;
    });
  }

  publishComment() {
    this.service.createComment(this.taskId, this.commentForm.get("content")?.value).subscribe((res: any) => {
      if (res.id != null) {
        this.snackBar.open("Comment posted successfully", "Close", { duration: 5000 });
        this.getComments();
        this.commentForm.reset();
      } else {
        this.snackBar.open("Something went wrong", "Close", { duration: 5000 });
      }
    });
  }

  // NEW: Get full image URL
  getImageUrl(url: string): string {
    return `http://localhost:8080/${url}`;
  }

  // NEW: Open image in new tab
  openImageFullScreen(url: string) {
    window.open(this.getImageUrl(url), '_blank');
  }

  // NEW: Download attachment
  downloadAttachment() {
    if (this.taskData.attachmentUrl) {
      const link = document.createElement('a');
      link.href = this.getImageUrl(this.taskData.attachmentUrl);
      link.download = this.taskData.attachmentName || 'task-attachment';
      link.target = '_blank';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      this.snackBar.open("Download started", "Close", { duration: 3000 });
    }
  }
}