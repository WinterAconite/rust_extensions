import eslint from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";

const eslintConfig = defineConfig([
  eslint.configs.recommended,
  {
    files: ["**/*.{ts,tsx}"],
    rules: {
      "no-debugger": "error",
      "no-console": "warn",
    },
  },
  globalIgnores([
    "**/node_modules/**",
    "**/build/**",
    "**/dist/**",
    "**/out/**",
  ]),
]);

export default eslintConfig;