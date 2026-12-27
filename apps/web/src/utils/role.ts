import type { Role } from "@puffinpal/permissions";

export const roleLabel = (role: Role) =>
  role
    .toLowerCase()
    .replaceAll("_", " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
