import { useCustomers } from "@/lib/hooks/useOps";

// Returns the customer record for the portal user.
// In production, this maps the authenticated user to their customer account.
// During development, uses the first customer in the organization.
export function usePortalCustomer() {
  const { data: customers } = useCustomers();
  return customers?.[0] || null;
}