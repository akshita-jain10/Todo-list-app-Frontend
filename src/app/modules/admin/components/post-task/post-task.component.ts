import { Component } from '@angular/core';
import { AdminService } from '../../services/admin.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';

@Component({
  selector: 'app-post-task',
  templateUrl: './post-task.component.html',
  styleUrls: ['./post-task.component.css']
})
export class PostTaskComponent {
  taskForm!: FormGroup;
  listOfEmployees: any = [];
  listOfPriorities: any = ["LOW", "MEDIUM", "HIGH"];
  
  // NEW: File upload properties
  selectedFile: File | null = null;
  selectedFileName: string = '';
  imagePreview: string | ArrayBuffer | null = null;

  constructor(
    private adminService: AdminService,
    private fb: FormBuilder,
    private snackBar: MatSnackBar,
    private router: Router
  ) {
    this.getUsers();
    this.taskForm = this.fb.group({
      employeeId: [null, [Validators.required]],
      title: [null, [Validators.required]],
      description: [null, [Validators.required]],
      dueDate: [null, [Validators.required]],
      priority: [null, [Validators.required]],
    });
  }

  getUsers() {
    this.adminService.getUsers().subscribe((res) => {
      this.listOfEmployees = res;
      console.log(res);
    });
  }

  // NEW: Handle file selection
  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        this.snackBar.open('Please select an image file', 'Close', { duration: 3000 });
        return;
      }

      // Validate file size (10MB)
      if (file.size > 10 * 1024 * 1024) {
        this.snackBar.open('File size should not exceed 10MB', 'Close', { duration: 3000 });
        return;
      }

      this.selectedFile = file;
      this.selectedFileName = file.name;

      // Generate preview
      const reader = new FileReader();
      reader.onload = (e) => {
        this.imagePreview = e.target?.result || null;
      };
      reader.readAsDataURL(file);
    }
  }

  // NEW: Remove selected file
  removeFile() {
    this.selectedFile = null;
    this.selectedFileName = '';
    this.imagePreview = null;
  }

  postTask() {
    console.log(this.taskForm.value);
    
    // Create FormData for multipart request
    const formData = new FormData();
    formData.append('task', JSON.stringify(this.taskForm.value));
    
    if (this.selectedFile) {
      formData.append('file', this.selectedFile);
    }

    this.adminService.postTask(formData).subscribe(
      (res) => {
        if (res.id != null) {
          this.snackBar.open('Task posted successfully!', 'Close', { duration: 5000 });
          this.router.navigateByUrl('/admin/dashboard');
        } else {
          this.snackBar.open('Something went wrong', 'ERROR', { duration: 5000 });
        }
      },
      (error) => {
        this.snackBar.open('Error posting task', 'Close', { duration: 5000 });
      }
    );
  }
}