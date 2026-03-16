//src/app/core/services/service.service.ts
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Service, CreateServiceDto, UpdateServiceDto } from '../models/service.model';
import { API_CONFIG } from '../constants/api.constants';

@Injectable({ providedIn: 'root' })
export class ServiceService {
  private http = inject(HttpClient);
  private readonly baseUrl = `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.SERVICES.BASE}`;

  getAll(): Observable<{ data: Service[] }> {
    return this.http.get<{ data: Service[] }>(this.baseUrl);
  }

  getById(id: number): Observable<{ data: Service }> {
    return this.http.get<{ data: Service }>(`${this.baseUrl}/${id}`);
  }

  create(dto: CreateServiceDto): Observable<{ data: Service }> {
    return this.http.post<{ data: Service }>(this.baseUrl, dto);
  }

  update(id: number, dto: UpdateServiceDto): Observable<{ data: Service }> {
    return this.http.put<{ data: Service }>(`${this.baseUrl}/${id}`, dto);
  }

  delete(id: number): Observable<{ data: null }> {
    return this.http.delete<{ data: null }>(`${this.baseUrl}/${id}`);
  }

  getEmployeesByService(id: number): Observable<{ data: any[] }> {
    return this.http.get<{ data: any[] }>(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.SERVICES.EMPLOYEES(id)}`
    );
  }
}
