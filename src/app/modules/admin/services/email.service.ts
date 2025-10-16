import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SentEmail, EmailStats, EmailListResponse } from './email.model';
import { StorageService } from '../../../auth/services/storage/storage.service';
@Injectable({
  providedIn: 'root'
})
export class EmailService {
  private baseUrl = 'http://localhost:8080/api/admin/emails';

  constructor(private http: HttpClient) { }

  getSentEmails(page: number = 0, size: number = 10): Observable<EmailListResponse> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());
    
    return this.http.get<EmailListResponse>(`${this.baseUrl}/sent`, {
      headers: this.createAuthorizationHeader(),
      params: params
    });
  }

  getFailedEmails(): Observable<SentEmail[]> {
    return this.http.get<SentEmail[]>(`${this.baseUrl}/failed`, {
      headers: this.createAuthorizationHeader()
    });
  }

  resendEmail(emailId: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/resend/${emailId}`, {}, {
      headers: this.createAuthorizationHeader()
    });
  }

  getEmailStats(): Observable<EmailStats> {
    return this.http.get<EmailStats>(`${this.baseUrl}/stats`, {
      headers: this.createAuthorizationHeader()
    });
  }

  private createAuthorizationHeader(): HttpHeaders {
    return new HttpHeaders().set(
      'Authorization', 'Bearer ' + StorageService.getToken()
    );
  }
}