import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { environment } from '../environments/environment';

export interface Employee {
  id: number;
  name: string;
  job_title: string;
  department: string;
  corporate_email: string;
  corporate_phone: string | null;
  wage?: string;
  cpf?: string;
  personal_phone?: string | null;
  address?: string | null;
  is_active?: boolean;
}

export interface EmployeeInput {
  name: string;
  job_title: string;
  department: string;
  corporate_email: string;
  corporate_phone: string | null;
  wage: number;
  cpf: string;
  personal_phone: string | null;
  address: string | null;
}

@Injectable({ providedIn: 'root' })
export class EmployeeService {
  private http = inject(HttpClient);

  list() {
    return this.http.get<Employee[]>(`${environment.apiUrl}/employees`);
  }

  create(data: EmployeeInput) {
    return this.http.post<Employee>(`${environment.apiUrl}/employees`, data);
  }

  update(id: number, data: EmployeeInput) {
    return this.http.patch<Employee>(`${environment.apiUrl}/employees/${id}`, data);
  }

  terminate(id: number) {
    return this.http.patch<Employee>(`${environment.apiUrl}/employees/${id}/terminate`, {});
  }
}
