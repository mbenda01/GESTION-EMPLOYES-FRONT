//src/app/core/services/employee.service.ts
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  Employee,
  EmployeeWithDetails,
  CreateEmployeeDto,
  UpdateEmployeeDto
} from '../models/employee.model';
import { API_CONFIG } from '../constants/api.constants';

@Injectable({ providedIn: 'root' })
export class EmployeeService {
  private http = inject(HttpClient);
  private readonly baseUrl = `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.EMPLOYEES.BASE}`;

  getAll(): Observable<{ data: Employee[] }> {
    return this.http.get<{ data: Employee[] }>(this.baseUrl);
  }

  getById(id: number): Observable<{ data: Employee }> {
    return this.http.get<{ data: Employee }>(`${this.baseUrl}/${id}`);
  }

  getAllWithDetails(): Observable<{ data: EmployeeWithDetails[] }> {
    return this.http.get<{ data: EmployeeWithDetails[] }>(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.EMPLOYEES.DETAILS}`
    );
  }

  getNoManager(): Observable<{ data: Employee[] }> {
    return this.http.get<{ data: Employee[] }>(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.EMPLOYEES.NO_MANAGER}`
    );
  }

  getBySalaryMin(amount: number): Observable<{ data: Employee[] }> {
    return this.http.get<{ data: Employee[] }>(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.EMPLOYEES.SALARY_MIN(amount)}`
    );
  }

  create(dto: CreateEmployeeDto): Observable<{ data: Employee }> {
    return this.http.post<{ data: Employee }>(this.baseUrl, dto);
  }

  update(id: number, dto: UpdateEmployeeDto): Observable<{ data: Employee }> {
    return this.http.put<{ data: Employee }>(`${this.baseUrl}/${id}`, dto);
  }

  delete(id: number): Observable<{ data: null }> {
    return this.http.delete<{ data: null }>(`${this.baseUrl}/${id}`);
  }

  formatPrice(salary: number): string {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'XOF',
      minimumFractionDigits: 0
    }).format(salary);
  }
}
