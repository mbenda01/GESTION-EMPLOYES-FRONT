//src/app/core/constants/api.constant.ts
export const API_CONFIG = {
  BASE_URL: 'http://localhost:3000',
  ENDPOINTS: {
    DEPARTMENTS: {
      BASE: '/departments',
      BY_ID: (id: number) => `/departments/${id}`,
    },
    SERVICES: {
      BASE: '/services',
      BY_ID: (id: number) => `/services/${id}`,
      EMPLOYEES: (id: number) => `/services/${id}/employees`,
    },
    EMPLOYEES: {
      BASE: '/employees',
      BY_ID: (id: number) => `/employees/${id}`,
      NO_MANAGER: '/employees/no-manager',
      DETAILS: '/employees/details',
      SALARY_MIN: (amount: number) => `/employees/salary/min/${amount}`,
    }
  }
} as const;

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  PAGE_SIZE: 5,
} as const;

