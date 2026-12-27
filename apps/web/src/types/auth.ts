import type { Permission, Role } from "@puffinpal/permissions";

export interface User {
  id: string;
  fullName: string;
  email: string;
  avatarUrl: string | null;
  onboardingStatus?: "LEGACY" | "PENDING" | "IN_PROGRESS" | "COMPLETED" | "SKIPPED";
  onboardingStep?: string;
}

export interface Profile {
  user: User;
  organization: {
    id: string;
    name: string;
    slug: string;
    currency: string;
    logoUrl?: string | null;
  };
  role: Role;
  permissions: Permission[];
}

export interface OrganizationChoice {
  organizations: { name: string; slug: string }[];
}

export interface Session extends Profile {
  accessToken: string;
  tokenType: string;
  expiresIn: number;
}
