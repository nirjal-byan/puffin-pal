import { FRIENDLY_MESSAGES, UNEXPECTED } from "../constants/error-messages";

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
  }
}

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

export function responseMessage(status: number, message: unknown) {
  if (status === 429) return "Too many attempts. Please wait a minute before trying again.";
  if (Array.isArray(message)) return message.map(String).map(validationMessage).join(" ");
  if (typeof message !== "string")
    return status >= 500 ? UNEXPECTED : "We couldn’t complete your request. Please try again.";
  if (/^Cannot (GET|POST|PUT|PATCH|DELETE) /.test(message))
    return "We couldn’t find what you were looking for. Please refresh the page and try again.";
  return FRIENDLY_MESSAGES[message] ?? message;
}

export const errorMessage = (error: unknown) =>
  error instanceof Error && !/^(Type|Range|Reference|Syntax)Error$/.test(error.name)
    ? error.message
    : "Something went wrong. Please try again.";
