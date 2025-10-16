import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { StorageService } from '../../../auth/services/storage/storage.service';

const BASIC_URL = "http://localhost:8080/"

@Injectable({
  providedIn: 'root'
})
export class AdminService {

  constructor(private http: HttpClient) { }

  getUsers(): Observable<any> {
    return this.http.get(BASIC_URL + "api/admin/users", {
      headers: this.createAuthorizationHeader()
    });
  }

  postTask(formData: FormData): Observable<any> {
    return this.http.post(BASIC_URL + "api/admin/task", formData, {
      headers: this.createAuthorizationHeaderForFile()
    });
  }

  updateTask(id: string, formData: FormData): Observable<any> {
    return this.http.put(`${BASIC_URL}api/admin/task/${id}`, formData, {
      headers: this.createAuthorizationHeaderForFile()
    });
  }

 getAllTasks(page?: number, size?: number): Observable<any> {
  // Check if method has parameters
  if (page !== undefined && size !== undefined) {
    return this.http.get(`${BASIC_URL}api/admin/tasks?page=${page}&size=${size}`, {
      headers: this.createAuthorizationHeader()
    });
  }
  
  // Return ALL tasks without pagination
  return this.http.get(`${BASIC_URL}api/admin/tasks`, {
    headers: this.createAuthorizationHeader()
  });
}
  searchTask(title: string): Observable<any> {
    return this.http.get(`${BASIC_URL}api/admin/tasks/search`, {
      headers: this.createAuthorizationHeader(),
      params: { title: title }
    });
  }

  deleteTask(id: string): Observable<any> {
    return this.http.delete(BASIC_URL + "api/admin/task/" + id, {
      headers: this.createAuthorizationHeader()
    });
  }

  getTaskById(id: string): Observable<any> {
    return this.http.get(BASIC_URL + "api/admin/task/" + id, {
      headers: this.createAuthorizationHeader()
    });
  }

  createComment(id: string, content: string): Observable<any> {
    return this.http.post(
      BASIC_URL + "api/admin/task/comment/" + id,
      {},
      {
        headers: this.createAuthorizationHeader(),
        params: { content: content }
      }
    );
  }

  getCommentsByTask(id: string): Observable<any> {
    return this.http.get(BASIC_URL + "api/admin/comment/" + id, {
      headers: this.createAuthorizationHeader()
    });
  }

  private createAuthorizationHeader(): HttpHeaders {
    return new HttpHeaders().set(
      'Authorization', 'Bearer ' + StorageService.getToken()
    );
  }

  private createAuthorizationHeaderForFile(): HttpHeaders {
    return new HttpHeaders().set(
      'Authorization', 'Bearer ' + StorageService.getToken()
    );
  }
}