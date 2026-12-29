import { nextJsConfig } from "@repo/eslint-config/next-js";
import perfectionist from "eslint-plugin-perfectionist";

/** @type {import("eslint").Linter.Config[]} */
export default [
  ...nextJsConfig,
  {
    files: ["**/*.{ts,tsx}"],
    plugins: { perfectionist },
    rules: {
      "perfectionist/sort-imports": [
        "error",
        {
          type: "natural",
          groups: ["builtin", "external", "internal", "parent", "sibling", "index", "type"],
          newlinesBetween: 1,
        },
      ],
      "perfectionist/sort-exports": ["error", { type: "natural" }],
      "perfectionist/sort-named-imports": ["error", { type: "natural" }],
    },
  },
];
