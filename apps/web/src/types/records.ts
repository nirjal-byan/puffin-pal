import type { Role } from "@puffinpal/permissions";
import type { User } from "./auth";

export interface Client {
  id: string;
  name: string;
  email: string;
  companyName: string | null;
  taxId: string | null;
}

export interface Member {
  id: string;
  userId: string;
  role: Role;
  user: User | null;
}

export interface FinancialRecord {
  id: string;
  invoiceNumber?: string;
  version?: number;
  title?: string;
  clientName?: string;
  status?: string;
  displayStatus?: string;
  active?: boolean;
  isOverdue?: boolean;
  currency?: string | null;
  total?: string;
  totalPaid?: string;
  outstandingBalance?: string;
  amount?: string;
  monthlyAmount?: string;
  dueDate?: string;
  date?: string;
  billingDay?: number;
}

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: string;
  amount: string;
}
