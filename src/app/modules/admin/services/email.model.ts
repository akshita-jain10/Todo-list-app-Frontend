export interface SentEmail {
  id: string;
  taskId: string;
  taskTitle: string;
  employeeEmail: string;
  employeeName: string;
  dueDate: Date;
  alertType: 'DUE_SOON' | 'OVERDUE';
  emailContent: string;
  sentAt: Date;
  success: boolean;
  errorMessage?: string;
}

export interface EmailStats {
  failedEmailsCount: number;
  totalSent: number;
  successRate: number;
}

export interface EmailListResponse {
  content: SentEmail[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}

export interface ResendResponse {
  message: string;
  success: boolean;
}