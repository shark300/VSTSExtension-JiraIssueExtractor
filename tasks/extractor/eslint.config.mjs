import { resolve } from "node:path";
import js from "@eslint/js";
import tsPlugin from "@typescript-eslint/eslint-plugin";
import { defineConfig, includeIgnoreFile } from "eslint/config";
import prettier from "eslint-config-prettier/flat";
import globals from "globals";

export default defineConfig(
  includeIgnoreFile(resolve(import.meta.dirname, "../../.prettierignore"), {
    gitignoreResolution: true,
  }),
  js.configs.recommended,
  {
    languageOptions: {
      globals: { ...globals.browser, ...globals.node },
    },
  },
  {
    files: ["**/*.{ts,tsx,mts,cts}"],
    extends: [tsPlugin.configs["flat/recommended"]],
  },
  prettier,
);
