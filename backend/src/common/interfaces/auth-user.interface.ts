export interface AuthUser {
  id: string;
  email: string;
  fullName?: string;
  role: string;
  tenantId: string;
  organizationId?: string | null;
  language?: string;
  mustChangePassword?: boolean;
}
