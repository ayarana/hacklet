import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { environment } from '../environments/environment';

export interface CreatedUser {
  id: number;
  employee_id: number;
  login: string;
  role: 'admin' | 'employee';
}

@Injectable({ providedIn: 'root' })
export class UserService {
  private http = inject(HttpClient);

  create(employeeId: number, password: string, role: 'admin' | 'employee') {
    return this.http.post<CreatedUser>(`${environment.apiUrl}/users`, { employeeId, password, role });
  }
}
