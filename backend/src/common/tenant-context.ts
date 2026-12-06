import { AsyncLocalStorage } from "node:async_hooks";

export interface TenantContext {
  tenantId?: string;
  userId?: string;
  role?: string;
}

/**
 * Request-scoped tenant context. The Prisma middleware reads this to apply
 * tenant filtering and injection as defence in depth on top of the guards.
 */
export const tenantStorage = new AsyncLocalStorage<TenantContext>();

export function getTenantContext(): TenantContext {
  return tenantStorage.getStore() ?? {};
}
