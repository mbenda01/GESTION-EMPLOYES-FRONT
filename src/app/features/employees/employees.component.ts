/*src/app/features/employees/employees.component.ts*/
import { Component, OnInit, OnDestroy, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { EmployeeService } from '../../core/services/employee.service';
import { ServiceService } from '../../core/services/service.service';
import { Employee, EmployeeWithDetails } from '../../core/models/employee.model';
import { Service } from '../../core/models/service.model';

@Component({
  selector: 'app-employees',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './employees.component.html',
  styleUrls: ['./employees.component.css']
})
export class EmployeesComponent implements OnInit, OnDestroy {
  private employeeService = inject(EmployeeService);
  private serviceService  = inject(ServiceService);
  private router          = inject(Router);
  private fb              = inject(FormBuilder);
  private destroy$        = new Subject<void>();

  employees        = signal<EmployeeWithDetails[]>([]);
  allEmployees     = signal<Employee[]>([]);
  services         = signal<Service[]>([]);
  loading          = signal<boolean>(false);
  error            = signal<string | null>(null);

  // Pagination
  readonly PAGE_SIZE = 5;
  currentPage      = signal<number>(1);

  // Modals
  showAddModal     = signal<boolean>(false);
  modalLoading     = signal<boolean>(false);
  modalSuccess     = signal<boolean>(false);
  showDeleteModal  = signal<boolean>(false);
  deleteLoading    = signal<boolean>(false);
  selectedEmployee = signal<EmployeeWithDetails | null>(null);

  // Filtres
  private readonly _search         = signal<string>('');
  private readonly _filterService  = signal<string>('');
  private readonly _salaryMin      = signal<string>('');
  private readonly _showNoManager  = signal<boolean>(false);

  get search(): string        { return this._search(); }
  set search(v: string)       { this._search.set(v); }

  get filterService(): string { return this._filterService(); }
  set filterService(v: string){ this._filterService.set(v); }

  get salaryMin(): string     { return this._salaryMin(); }
  set salaryMin(v: string)    { this._salaryMin.set(v); }

  get showNoManager(): boolean     { return this._showNoManager(); }
  set showNoManager(v: boolean)    { this._showNoManager.set(v); }

  filteredEmployees = computed(() => {
    let list = this.employees();
    const s      = this._search().toLowerCase().trim();
    const svc    = this._filterService();
    const salMin = parseFloat(this._salaryMin());
    const noMgr  = this._showNoManager();

    if (s) {
      list = list.filter(e =>
        e.firstName.toLowerCase().includes(s) ||
        e.lastName.toLowerCase().includes(s)  ||
        e.position.toLowerCase().includes(s)  ||
        e.email.toLowerCase().includes(s)
      );
    }
    if (svc) {
      list = list.filter(e => e.serviceId === +svc);
    }
    if (!isNaN(salMin) && salMin > 0) {
      list = list.filter(e => +e.salary > salMin);
    }
    if (noMgr) {
      list = list.filter(e => !e.managerId);
    }
    return list;
  });

  paginatedEmployees = computed(() => {
    const start = (this.currentPage() - 1) * this.PAGE_SIZE;
    return this.filteredEmployees().slice(start, start + this.PAGE_SIZE);
  });

  totalPages = computed(() =>
    Math.ceil(this.filteredEmployees().length / this.PAGE_SIZE)
  );

  pageNumbers = computed(() => {
    const total   = this.totalPages();
    const current = this.currentPage();
    let start = Math.max(1, current - 2);
    let end   = Math.min(total, start + 4);
    if (end - start < 4) start = Math.max(1, end - 4);
    const pages: number[] = [];
    for (let i = start; i <= end; i++) pages.push(i);
    return pages;
  });

  addForm!: FormGroup;

  ngOnInit(): void {
    this.buildForm();
    this.loadEmployees();
    this.loadServices();
    this.loadAllEmployees();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private buildForm(): void {
    this.addForm = this.fb.group({
      registrationNumber: ['',   [Validators.required]],
      firstName:          ['',   [Validators.required]],
      lastName:           ['',   [Validators.required]],
      gender:             ['',   [Validators.required]],
      birthDate:          ['',   [Validators.required]],
      hireDate:           ['',   [Validators.required]],
      email:              ['',   [Validators.required, Validators.email]],
      phone:              [''],
      position:           ['',   [Validators.required]],
      salary:             [null, [Validators.required, Validators.min(1)]],
      serviceId:          [null, [Validators.required]],
      managerId:          [null]
    });
  }

  hasError(field: string, err: string): boolean {
    const c = this.addForm.get(field);
    return !!(c?.hasError(err) && (c?.dirty || c?.touched));
  }

  getServiceName(id: number): string {
    const svc = this.services().find(s => s.id === id);
    return svc ? svc.name : '—';
  }

  getManagerName(id: number | null | undefined): string {
    if (!id) return '—';
    const emp = this.allEmployees().find(e => e.id === id);
    return emp ? `${emp.firstName} ${emp.lastName}` : '—';
  }

  resetFilters(): void {
    this._search.set('');
    this._filterService.set('');
    this._salaryMin.set('');
    this._showNoManager.set(false);
    this.currentPage.set(1);
  }

  onPageChange(p: number): void {
    if (p < 1 || p > this.totalPages()) return;
    this.currentPage.set(p);
  }

  loadEmployees(): void {
    this.loading.set(true);
    this.error.set(null);
    this.employeeService.getAllWithDetails()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (res) => {
          this.employees.set(res.data);
          this.loading.set(false);
        },
        error: () => {
          this.error.set('Erreur lors du chargement des employés.');
          this.loading.set(false);
        }
      });
  }

  loadAllEmployees(): void {
    this.employeeService.getAll()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (res) => this.allEmployees.set(res.data),
        error: () => {}
      });
  }

  loadServices(): void {
    this.serviceService.getAll()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (res) => this.services.set(res.data),
        error: () => {}
      });
  }

  // ── Navigation détail ────────────────────────────
  goToDetail(id: number): void {
    this.router.navigate(['/employees', id]);
  }

  // ── Add ──────────────────────────────────────────
  openAdd(): void {
    this.addForm.reset();
    this.modalSuccess.set(false);
    this.showAddModal.set(true);
  }

  closeAdd(): void {
    this.showAddModal.set(false);
  }

  submitAdd(): void {
    if (this.addForm.invalid) {
      Object.keys(this.addForm.controls).forEach(k =>
        this.addForm.get(k)?.markAsTouched()
      );
      return;
    }
    this.modalLoading.set(true);
    const v = this.addForm.value;
    this.employeeService.create({
      ...v,
      salary:    +v.salary,
      serviceId: +v.serviceId,
      managerId: v.managerId ? +v.managerId : undefined
    })
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => {
          this.modalLoading.set(false);
          this.modalSuccess.set(true);
          setTimeout(() => {
            this.closeAdd();
            this.loadEmployees();
            this.loadAllEmployees();
          }, 1400);
        },
        error: (err) => {
          this.modalLoading.set(false);
          this.error.set(
            err?.error?.message || 'Erreur lors de la création.'
          );
        }
      });
  }

  // ── Delete ───────────────────────────────────────
  openDelete(emp: EmployeeWithDetails, event: Event): void {
    event.stopPropagation();
    this.selectedEmployee.set(emp);
    this.showDeleteModal.set(true);
  }

  closeDelete(): void {
    this.showDeleteModal.set(false);
    this.selectedEmployee.set(null);
  }

  confirmDelete(): void {
    const emp = this.selectedEmployee();
    if (!emp) return;
    this.deleteLoading.set(true);
    this.employeeService.delete(emp.id)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => {
          this.deleteLoading.set(false);
          this.closeDelete();
          this.loadEmployees();
          this.loadAllEmployees();
        },
        error: () => {
          this.deleteLoading.set(false);
          this.error.set('Erreur lors de la suppression.');
        }
      });
  }

  formatSalary(salary: number): string {
    return this.employeeService.formatPrice(salary);
  }

  getGenderLabel(g: string): string {
    return g === 'F' ? 'Mme' : 'M.';
  }

  getInitials(firstName: string, lastName: string): string {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  }
}
