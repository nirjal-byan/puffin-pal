const SESSION_EXPIRED = "Your session has expired. Please sign in again.";
const UNAVAILABLE = "This service is temporarily unavailable. Please try again in a few minutes.";
export const UNEXPECTED = "Something went wrong on our end. Please try again in a few minutes.";

export const FRIENDLY_MESSAGES: Record<string, string> = {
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
