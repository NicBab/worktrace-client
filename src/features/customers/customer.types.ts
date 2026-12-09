export interface CustomerRecord {
  id: string; organizationId: string; name: string; email: string | null;
  phone: string | null; isActive: boolean; archivedAt: string | null;
  createdAt: string; updatedAt: string;
}
export interface CustomerList { customers: CustomerRecord[]; page: number; }
export interface CustomerListQuery { organizationId: string; page: number; }
export interface CreateCustomerInput { organizationId: string; name: string; email?: string; phone?: string; }
