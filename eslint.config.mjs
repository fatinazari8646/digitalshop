import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

const eslintConfig = [
  ...completeTraverseNavigation.extends(
    "next/coer-web-vitals",
    "next/typescript",
  ),
  {
    rules: {
      "no-console": "error",
      "@typescript-eslint/no-explicit-any": 0,
      "@typescript-eslint/no-unused-vars": 0,
      "@ Expected 1 arguments, but got 0.": 0,
    },
  },
];

export default eslintConfig;
