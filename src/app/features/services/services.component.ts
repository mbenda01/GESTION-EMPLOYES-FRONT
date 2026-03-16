/*src/app/features/services/services.component.ts*/
import { Component, OnInit, OnDestroy, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Subject, takeUntil } from 'rxjs';
import { ServiceService } from '../../core/services/service.service';
import { DepartmentService } from '../../core/services/department.service';
import { Service } from '../../core/models/service.model';
import { Department } from '../../core/models/department.model';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.css']
})
export class ServicesComponent implements OnInit, OnDestroy {
  private serviceService = inject(ServiceService);
  private departmentService = inject(DepartmentService);
  private fb = inject(FormBuilder);
  private destroy$ = new Subject<void>();

  services = signal<Service[]>([]);
  departments = signal<Department[]>([]);
  loading = signal<boolean>(false);
  error = signal<string | null>(null);

  // Modal Add
  showAddModal = signal<boolean>(false);
  modalLoading = signal<boolean>(false);
  modalSuccess = signal<boolean>(false);

  // Modal Delete
  showDeleteModal = signal<boolean>(false);
  deleteLoading = signal<boolean>(false);
  selectedService = signal<Service | null>(null);

  // Search & Filter
  private readonly _search = signal<string>('');
  private readonly _filterDept = signal<string>('');

  get search(): string { return this._search(); }
  set search(v: string) { this._search.set(v); }

  get filterDept(): string { return this._filterDept(); }
  set filterDept(v: string) { this._filterDept.set(v); }

  filteredServices = computed(() => {
    let list = this.services();
    const s = this._search().toLowerCase().trim();
    const dept = this._filterDept();

    if (s) {
      list = list.filter(sv =>
        sv.name.toLowerCase().includes(s)
      );
    }
    if (dept) {
      list = list.filter(sv => sv.departmentId === +dept);
    }
    return list;
  });

  addForm!: FormGroup;

  ngOnInit(): void {
    this.buildForm();
    this.loadServices();
    this.loadDepartments();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private buildForm(): void {
    this.addForm = this.fb.group({
      name:         ['', [Validators.required, Validators.minLength(2)]],
      budget:       [null, [Validators.required, Validators.min(1)]],
      departmentId: [null, [Validators.required]]
    });
  }

  hasError(field: string, err: string): boolean {
    const c = this.addForm.get(field);
    return !!(c?.hasError(err) && (c?.dirty || c?.touched));
  }

  getDepartmentName(id: number): string {
    const dept = this.departments().find(d => d.id === id);
    return dept ? dept.name : '—';
  }

  resetFilters(): void {
    this._search.set('');
    this._filterDept.set('');
  }

  loadServices(): void {
    this.loading.set(true);
    this.error.set(null);
    this.serviceService.getAll()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (res) => {
          this.services.set(res.data);
          this.loading.set(false);
        },
        error: () => {
          this.error.set('Erreur lors du chargement des services.');
          this.loading.set(false);
        }
      });
  }

  loadDepartments(): void {
    this.departmentService.getAll()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (res) => this.departments.set(res.data),
        error: () => {}
      });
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
    this.serviceService.create({
      name: v.name,
      budget: +v.budget,
      departmentId: +v.departmentId
    })
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => {
          this.modalLoading.set(false);
          this.modalSuccess.set(true);
          setTimeout(() => {
            this.closeAdd();
            this.loadServices();
          }, 1400);
        },
        error: () => {
          this.modalLoading.set(false);
          this.error.set('Erreur lors de la création.');
        }
      });
  }

  // ── Delete ───────────────────────────────────────
  openDelete(sv: Service): void {
    this.selectedService.set(sv);
    this.showDeleteModal.set(true);
  }

  closeDelete(): void {
    this.showDeleteModal.set(false);
    this.selectedService.set(null);
  }

  confirmDelete(): void {
    const sv = this.selectedService();
    if (!sv) return;
    this.deleteLoading.set(true);
    this.serviceService.delete(sv.id)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => {
          this.deleteLoading.set(false);
          this.closeDelete();
          this.loadServices();
        },
        error: () => {
          this.deleteLoading.set(false);
          this.error.set('Erreur lors de la suppression.');
        }
      });
  }
}
