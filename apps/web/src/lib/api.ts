import type { Permission, Role } from "@puffinpal/permissions";

export const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api/v1").replace(
  /\/$/,
  "",
);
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
export interface Session extends Profile {
  accessToken: string;
  tokenType: string;
  expiresIn: number;
}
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
  totalPaid?: string;
  outstandingBalance?: string;
  displayStatus?: string;
  isOverdue?: boolean;
  currency?: string | null;
  id: string;
  invoiceNumber?: string;
  version?: number;
  title?: string;
  clientName?: string;
  status?: string;
  active?: boolean;
  total?: string;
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

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
  }
}
const SESSION_EXPIRED = "Your session has expired. Please sign in again.";
const UNAVAILABLE = "This service is temporarily unavailable. Please try again in a few minutes.";
const UNEXPECTED = "Something went wrong on our end. Please try again in a few minutes.";

const FRIENDLY_MESSAGES: Record<string, string> = {
  "Invalid credentials":
    "We couldn’t sign you in. Please check your organization slug, email address and password, then try again.",
  "Bearer token required": SESSION_EXPIRED,
  "Invalid or expired token": SESSION_EXPIRED,
  "Invalid token claims": SESSION_EXPIRED,
  "Invalid session": SESSION_EXPIRED,
  "Session no longer valid": SESSION_EXPIRED,
  Unauthorized: SESSION_EXPIRED,
  "Membership is no longer valid":
    "You no longer have access to this organization. Please contact your administrator.",
  "Insufficient permissions":
    "You don’t have permission to do this. Please contact your administrator if you need access.",
  "Request origin is not allowed":
    "We couldn’t verify this request. Please refresh the page and try again.",
  "Internal server error": UNEXPECTED,
  "Service unavailable": UNAVAILABLE,
  "Object storage is not configured": UNAVAILABLE,
  "Object storage is unavailable": UNAVAILABLE,
  "Invoice export queue is unavailable": UNAVAILABLE,
  "Recurring invoice queue is unavailable": UNAVAILABLE,
  "Payroll automation queue is unavailable": UNAVAILABLE,
  "Payslip queue is unavailable": UNAVAILABLE,
  "Authentication rate limiting is temporarily unavailable": UNAVAILABLE,
};

function validationMessage(message: string) {
  if (/^(\S+\.)?property \S+ should not exist$/.test(message))
    return "Some of the information could not be accepted. Please refresh the page and try again.";
  const [, path, rule] = /^(\S+) ((?:must|should) .+)$/.exec(message) ?? [];
  if (!path || !rule) return message;
  const words = path
    .slice(path.lastIndexOf(".") + 1)
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .toLowerCase();
  const field = words.charAt(0).toUpperCase() + words.slice(1);
  if (rule.includes("regular expression")) return `${field} is not in the expected format.`;
  const readable = rule
    .replace("must be longer than or equal to", "must be at least")
    .replace("must be shorter than or equal to", "must be no more than")
    .replace("must be an email", "must be a valid email address")
    .replace("must be a string", "is required")
    .replace("should not be empty", "is required");
  return `${field} ${readable}.`;
}

function responseMessage(status: number, message: unknown) {
  if (status === 429) return "Too many attempts. Please wait a minute before trying again.";
  if (Array.isArray(message)) return message.map(String).map(validationMessage).join(" ");
  if (typeof message !== "string")
    return status >= 500 ? UNEXPECTED : "We couldn’t complete your request. Please try again.";
  if (/^Cannot (GET|POST|PUT|PATCH|DELETE) /.test(message))
    return "We couldn’t find what you were looking for. Please refresh the page and try again.";
  return FRIENDLY_MESSAGES[message] ?? message;
}

async function rawRequest<T>(
  path: string,
  options: {
    token?: string;
    method?: string;
    body?: unknown;
    signal?: AbortSignal;
    responseType?: "blob" | "file";
  } = {},
): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method: options.method ?? "GET",
      cache: "no-store",
      credentials: "include",
      signal: options.signal,
      headers: {
        ...(options.body !== undefined && !(options.body instanceof FormData)
          ? { "Content-Type": "application/json" }
          : {}),
        ...(options.token ? { Authorization: `Bearer ${options.token}` } : {}),
      },
      ...(options.body !== undefined
        ? { body: options.body instanceof FormData ? options.body : JSON.stringify(options.body) }
        : {}),
    });
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") throw error;
    throw new ApiError(
      "We couldn’t connect to PuffinPal. Please check your internet connection and try again.",
      0,
    );
  }
  if (response.ok && options.responseType === "file") return (await response.blob()) as T;
  if (response.ok && options.responseType === "blob") {
    if (!response.headers.get("content-type")?.includes("application/pdf"))
      throw new ApiError("The server did not return a PDF. Please try again.", 502);
    return (await response.blob()) as T;
  }
  const body = await response.json().catch(() => null);
  if (!response.ok)
    throw new ApiError(responseMessage(response.status, body?.message), response.status);
  return body as T;
}
let activeSession: Session | null = null;
let sessionGeneration = 0;
let refreshPromise: Promise<Session> | null = null;
const sessionListeners = new Set<() => void>();
export const getActiveSession = () => activeSession;
export const getServerSession = () => null;
export function subscribeSession(listener: () => void) {
  sessionListeners.add(listener);
  return () => {
    sessionListeners.delete(listener);
  };
}
function publishSession(next: Session | null) {
  activeSession = next;
  sessionListeners.forEach((listener) => listener());
}
export function setActiveSession(next: Session | null) {
  sessionGeneration++;
  refreshPromise = null;
  publishSession(next);
}
export function refreshSession(): Promise<Session> {
  if (refreshPromise) return refreshPromise;
  const generation = sessionGeneration;
  const pending = rawRequest<Session>("/auth/refresh", { method: "POST" }).then((session) => {
    if (generation !== sessionGeneration) throw new ApiError("Session changed. Try again.", 409);
    publishSession(session);
    return session;
  });
  refreshPromise = pending;
  void pending
    .finally(() => {
      if (refreshPromise === pending) refreshPromise = null;
    })
    .catch(() => {});
  return pending;
}
export async function apiRequest<T>(
  path: string,
  options: {
    token?: string;
    method?: string;
    body?: unknown;
    signal?: AbortSignal;
    responseType?: "blob" | "file";
  } = {},
): Promise<T> {
  const generation = sessionGeneration;
  const token = options.token ? (activeSession?.accessToken ?? options.token) : undefined;
  try {
    return await rawRequest<T>(path, { ...options, token });
  } catch (error) {
    if (!(error instanceof ApiError) || error.status !== 401 || !options.token) throw error;
    if (generation !== sessionGeneration) throw new ApiError("Session changed. Try again.", 409);
    // Other requests may already have renewed this token. Share one refresh
    // request and retry once rather than logging out on normal token expiry.
    try {
      const session =
        activeSession?.accessToken !== token && activeSession
          ? activeSession
          : await refreshSession();
      if (generation !== sessionGeneration) throw new ApiError("Session changed. Try again.", 409);
      return await rawRequest<T>(path, {
        ...options,
        token: session.accessToken,
      });
    } catch (failure) {
      if (generation !== sessionGeneration) throw new ApiError("Session changed. Try again.", 409);
      throw failure;
    }
  }
}

export const roleLabel = (role: Role) =>
  role
    .toLowerCase()
    .replaceAll("_", " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
export const errorMessage = (error: unknown) =>
  // Built-in errors such as TypeError describe code faults, not anything a user can act on.
  error instanceof Error && !/^(Type|Range|Reference|Syntax)Error$/.test(error.name)
    ? error.message
    : "Something went wrong. Please try again.";

export interface WorkspaceApi {
  <T>(
    path: string,
    options?: {
      method?: string;
      body?: unknown;
      signal?: AbortSignal;
      responseType?: "blob" | "file";
    },
  ): Promise<T>;
}
