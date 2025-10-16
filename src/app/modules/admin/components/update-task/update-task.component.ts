import { Component } from '@angular/core';
import { AdminService } from '../../services/admin.service';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-update-task',
  templateUrl: './update-task.component.html',
  styleUrls: ['./update-task.component.css']
})
export class UpdateTaskComponent {
  updateTaskForm!: FormGroup;
  listOfEmployees: any = [];
  listOfPriorities: any = ["LOW", "MEDIUM", "HIGH"];
  listOfStatus: any = ["PENDING", "INPROGRESS", "COMPLETED", "DEFERRED", "CANCELLED"];
  
  id: string = '';
  taskData: any = {};
  
  // NEW: File upload properties
  selectedFile: File | null = null;
  selectedFileName: string = '';
  imagePreview: string | ArrayBuffer | null = null;
  existingAttachment: any = null;
  
  constructor(
    private snackBar: MatSnackBar,
    private router: Router,
    private fb: FormBuilder,
    private adminService: AdminService,
    private service: AdminService,
    private route: ActivatedRoute
  ) {
    this.id = this.route.snapshot.params["id"];
    this.getTaskById();
    this.getUsers();
    this.updateTaskForm = this.fb.group({
      employeeId: [null, [Validators.required]],
      title: [null, [Validators.required]],
      description: [null, [Validators.required]],
      dueDate: [null, [Validators.required]],
      priority: [null, [Validators.required]],
      taskStatus: [null, [Validators.required]],
    });
  }

  getTaskById() {
    this.service.getTaskById(this.id).subscribe((res) => {
      console.log('Task data:', res);
      this.taskData = res;
      this.updateTaskForm.patchValue(res);
      
      // NEW: Load existing attachment if exists
      if (res.attachmentUrl) {
        this.existingAttachment = {
          url: res.attachmentUrl,
          name: res.attachmentName,
          type: res.attachmentType
        };
      }
    }, (error) => {
      console.error('Error fetching task:', error);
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

  // NEW: View existing attachment
  viewExistingAttachment() {
    if (this.existingAttachment?.url) {
      window.open(this.getImageUrl(this.existingAttachment.url), '_blank');
    }
  }

  // NEW: Get full image URL
  getImageUrl(url: string): string {
    return `http://localhost:8080/${url}`;
  }

  updateTask() {
    console.log(this.updateTaskForm.value);
    
    // Create FormData for multipart request
    const formData = new FormData();
    formData.append('task', JSON.stringify(this.updateTaskForm.value));
    
    if (this.selectedFile) {
      formData.append('file', this.selectedFile);
    }

    this.adminService.updateTask(this.id, formData).subscribe(
      (res) => {
        if (res.id != null) {
          this.snackBar.open('Task updated successfully!', 'Close', { duration: 5000 });
          this.router.navigateByUrl('/admin/dashboard');
        } else {
          this.snackBar.open('Something went wrong', 'ERROR', { duration: 5000 });
        }
      },
      (error) => {
        this.snackBar.open('Error updating task', 'Close', { duration: 5000 });
      }
    );
  }
}