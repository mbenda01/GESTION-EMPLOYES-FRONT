//src/app/core/services/department.service.ts
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Department, CreateDepartmentDto, UpdateDepartmentDto } from '../models/department.model';
import { API_CONFIG } from '../constants/api.constants';

@Injectable({ providedIn: 'root' })
export class DepartmentService {
  private http = inject(HttpClient);
  private readonly baseUrl = `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.DEPARTMENTS.BASE}`;

  getAll(): Observable<{ data: Department[] }> {
    return this.http.get<{ data: Department[] }>(this.baseUrl);
  }

  getById(id: number): Observable<{ data: Department }> {
    return this.http.get<{ data: Department }>(`${this.baseUrl}/${id}`);
  }

  create(dto: CreateDepartmentDto): Observable<{ data: Department }> {
    return this.http.post<{ data: Department }>(this.baseUrl, dto);
  }

  update(id: number, dto: UpdateDepartmentDto): Observable<{ data: Department }> {
    return this.http.put<{ data: Department }>(`${this.baseUrl}/${id}`, dto);
  }

  delete(id: number): Observable<{ data: null }> {
    return this.http.delete<{ data: null }>(`${this.baseUrl}/${id}`);
  }
}
