//src/app/core/models/department.model.ts
export interface Department {
  id: number;
  name: string;
  location: string;
}

export interface CreateDepartmentDto {
  name: string;
  location: string;
}

export interface UpdateDepartmentDto {
  name?: string;
  location?: string;
}
