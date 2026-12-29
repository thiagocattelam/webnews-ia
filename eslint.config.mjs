import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";
import vitest from "@vitest/eslint-plugin";

const SEM_MOCKS =
  "Mocks não são permitidos: os testes acessam o servidor e o banco de verdade (AGENTS.md).";

const metodosDeMock = [
  "mock",
  "doMock",
  "mockObject",
  "importMock",
  "fn",
  "spyOn",
  "stubGlobal",
  "stubEnv",
  "useFakeTimers",
  "setSystemTime",
];

const eslintConfig = defineConfig([
  ...nextVitals,
  {
    files: ["**/*.{js,jsx,mjs,cjs}"],
    plugins: { js },
    extends: ["js/recommended"],
  },
  {
    files: ["**/*.test.{js,mjs,jsx}"],
    plugins: { vitest },
    rules: vitest.configs.recommended.rules,
  },
  {
    files: ["tests/**/*.{js,mjs,jsx}", "**/*.test.{js,mjs,jsx}"],
    plugins: { vitest },
    rules: {
      "vitest/no-restricted-vi-methods": [
        "error",
        Object.fromEntries(metodosDeMock.map((metodo) => [metodo, SEM_MOCKS])),
      ],
    },
  },
  prettier,
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);

export default eslintConfig;
