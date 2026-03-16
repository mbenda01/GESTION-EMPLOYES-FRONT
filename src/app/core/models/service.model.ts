//src/app/core/models/service.model.ts
export interface Service {
  id: number;
  name: string;
  budget: string;
  departmentId: number;
  chiefId?: number | null;
}

export interface CreateServiceDto {
  name: string;
  budget: number;
  departmentId: number;
  chiefId?: number;
}

export interface UpdateServiceDto {
  name?: string;
  budget?: number;
  departmentId?: number;
  chiefId?: number | null;
}
