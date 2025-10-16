import { Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { EmailService } from '../../services/email.service';
import { SentEmail } from '../../services/email.model';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-email-list',
  templateUrl: './email-list.component.html',
  styleUrls: ['./email-list.component.css']
})
export class EmailListComponent implements OnInit {
  sentEmails: SentEmail[] = [];
  currentPage = 0;
  pageSize = 10;
  totalElements = 0;
  loading = false;

  displayedColumns: string[] = ['employee', 'task', 'alertType', 'sentAt', 'status', 'actions'];
  selectedEmail: SentEmail | null = null;

  @ViewChild('emailDialog') emailDialog!: TemplateRef<any>;

  constructor(
    private emailService: EmailService,
    private dialog: MatDialog
  ) { }

  ngOnInit(): void {
    this.loadSentEmails();
  }

  loadSentEmails(): void {
    this.loading = true;
    this.emailService.getSentEmails(this.currentPage, this.pageSize)
      .subscribe({
        next: (response) => {
          this.sentEmails = response.content;
          this.totalElements = response.totalElements;
          this.loading = false;
        },
        error: (error) => {
          console.error('Error loading emails:', error);
          this.loading = false;
        }
      });
  }

  onPageChange(event: any): void {
    this.currentPage = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadSentEmails();
  }

  resendEmail(emailId: string): void {
    this.emailService.resendEmail(emailId).subscribe({
      next: (response) => {
        alert('Email resent successfully!');
        this.loadSentEmails();
      },
      error: (error) => {
        alert('Failed to resend email: ' + error.error?.error || 'Unknown error');
      }
    });
  }

  getAlertTypeColor(alertType: string): string {
    switch (alertType) {
      case 'OVERDUE': return 'warn';
      case 'DUE_SOON': return 'accent';
      default: return 'primary';
    }
  }

  viewEmailContent(email: SentEmail): void {
    this.selectedEmail = email;
    this.dialog.open(this.emailDialog, {
      width: '600px',
      maxHeight: '80vh'
    });
  }

}