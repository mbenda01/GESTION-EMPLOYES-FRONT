/*src/app/features/employees/employee-detail/employee-detail.component.ts*/
import { Component, OnInit, OnDestroy, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { EmployeeService } from '../../../core/services/employee.service';
import { ServiceService } from '../../../core/services/service.service';
import { Employee } from '../../../core/models/employee.model';
import { Service } from '../../../core/models/service.model';

@Component({
  selector: 'app-employee-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employee-detail.component.html',
  styleUrls: ['./employee-detail.component.css']
})
export class EmployeeDetailComponent implements OnInit, OnDestroy {
  private route           = inject(ActivatedRoute);
  private router          = inject(Router);
  private employeeService = inject(EmployeeService);
  private serviceService  = inject(ServiceService);
  private destroy$        = new Subject<void>();

  employee  = signal<Employee | null>(null);
  manager   = signal<Employee | null>(null);
  service   = signal<Service | null>(null);
  loading   = signal<boolean>(false);
  error     = signal<string | null>(null);

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!id) {
      this.router.navigate(['/employees']);
      return;
    }
    this.loadEmployee(id);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private loadEmployee(id: number): void {
    this.loading.set(true);
    this.error.set(null);

    this.employeeService.getById(id)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (res) => {
          this.employee.set(res.data);
          this.loading.set(false);
          if (res.data.serviceId) {
            this.loadService(res.data.serviceId);
          }
          if (res.data.managerId) {
            this.loadManager(res.data.managerId);
          }
        },
        error: () => {
          this.error.set('Employé introuvable.');
          this.loading.set(false);
        }
      });
  }

  private loadService(serviceId: number): void {
    this.serviceService.getById(serviceId)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (res) => this.service.set(res.data),
        error: () => {}
      });
  }

  private loadManager(managerId: number): void {
    this.employeeService.getById(managerId)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (res) => this.manager.set(res.data),
        error: () => {}
      });
  }

  goBack(): void {
    this.router.navigate(['/employees']);
  }

  getInitials(firstName: string, lastName: string): string {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  }

  getGenderLabel(g: string): string {
    return g === 'F' ? 'Madame' : 'Monsieur';
  }

  getCivility(g: string): string {
    return g === 'F' ? 'Mme' : 'M.';
  }

  formatSalary(salary: number): string {
    return this.employeeService.formatPrice(salary);
  }

  formatDate(date: string): string {
    return new Date(date).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
  }

  getSeniority(hireDate: string): number {
    const hire = new Date(hireDate);
    const now  = new Date();
    return now.getFullYear() - hire.getFullYear();
  }
}
