//src/app/core/models/employee.model.ts
export type Gender = 'M' | 'F';

export interface Employee {
  id: number;
  registrationNumber: string;
  firstName: string;
  lastName: string;
  fullName?: string;
  gender: Gender;
  birthDate: string;
  hireDate: string;
  salary: number;
  email: string;
  phone?: string | null;
  position: string;
  serviceId: number;
  managerId?: number | null;
  seniority?: number;
  civility?: string;
}

export interface EmployeeWithDetails extends Employee {
  service?: {
    id: number;
    name: string;
  };
  department?: {
    id: number;
    name: string;
  };
}

export interface CreateEmployeeDto {
  registrationNumber: string;
  firstName: string;
  lastName: string;
  gender: Gender;
  birthDate: string;
  hireDate: string;
  salary: number;
  email: string;
  phone?: string;
  position: string;
  serviceId: number;
  managerId?: number;
}

export interface UpdateEmployeeDto {
  firstName?: string;
  lastName?: string;
  gender?: Gender;
  salary?: number;
  position?: string;
  serviceId?: number;
  managerId?: number | null;
}
