/*src/app/features/departments/departements.component.ts*/
import { Component, OnInit, OnDestroy, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Subject, takeUntil } from 'rxjs';
import { DepartmentService } from '../../core/services/department.service';
import { Department } from '../../core/models/department.model';

@Component({
  selector: 'app-departments',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './departments.component.html',
  styleUrls: ['./departments.component.css']
})
export class DepartmentsComponent implements OnInit, OnDestroy {
  private departmentService = inject(DepartmentService);
  private fb = inject(FormBuilder);
  private destroy$ = new Subject<void>();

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
  selectedDepartment = signal<Department | null>(null);

  // Search
  private readonly _search = signal<string>('');
  get search(): string { return this._search(); }
  set search(v: string) { this._search.set(v); }

  filteredDepartments = computed(() => {
    const s = this._search().toLowerCase().trim();
    if (!s) return this.departments();
    return this.departments().filter(d =>
      d.name.toLowerCase().includes(s) ||
      d.location.toLowerCase().includes(s)
    );
  });

  addForm!: FormGroup;

  ngOnInit(): void {
    this.buildForm();
    this.loadDepartments();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private buildForm(): void {
    this.addForm = this.fb.group({
      name:     ['', [Validators.required, Validators.minLength(2)]],
      location: ['', [Validators.required, Validators.minLength(2)]]
    });
  }

  hasError(field: string, err: string): boolean {
    const c = this.addForm.get(field);
    return !!(c?.hasError(err) && (c?.dirty || c?.touched));
  }

  loadDepartments(): void {
    this.loading.set(true);
    this.error.set(null);
    this.departmentService.getAll()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (res) => {
          this.departments.set(res.data);
          this.loading.set(false);
        },
        error: () => {
          this.error.set('Erreur lors du chargement des départements.');
          this.loading.set(false);
        }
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
    this.departmentService.create(this.addForm.value)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => {
          this.modalLoading.set(false);
          this.modalSuccess.set(true);
          setTimeout(() => {
            this.closeAdd();
            this.loadDepartments();
          }, 1400);
        },
        error: () => {
          this.modalLoading.set(false);
          this.error.set('Erreur lors de la création.');
        }
      });
  }

  // ── Delete ───────────────────────────────────────
  openDelete(dept: Department): void {
    this.selectedDepartment.set(dept);
    this.showDeleteModal.set(true);
  }

  closeDelete(): void {
    this.showDeleteModal.set(false);
    this.selectedDepartment.set(null);
  }

  confirmDelete(): void {
    const dept = this.selectedDepartment();
    if (!dept) return;
    this.deleteLoading.set(true);
    this.departmentService.delete(dept.id)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => {
          this.deleteLoading.set(false);
          this.closeDelete();
          this.loadDepartments();
        },
        error: () => {
          this.deleteLoading.set(false);
          this.error.set('Erreur lors de la suppression.');
        }
      });
  }
}
