import react from "@vitejs/plugin-react"
import { fileURLToPath } from "node:url"
import { defineConfig } from "vitest/config"

export default defineConfig({
  plugins: [react()],
  resolve: {
    tsconfigPaths: true,
    alias: {
      // `server-only` throws outside the React Server environment; tests import server modules directly.
      "server-only": fileURLToPath(new URL("./tests/setup/empty-module.ts", import.meta.url)),
    },
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./tests/setup/vitest.setup.ts"],
    include: ["src/**/*.test.{ts,tsx}", "scripts/**/*.test.ts"],
    restoreMocks: true,
    unstubEnvs: true,
    coverage: {
      provider: "v8",
      include: ["src/**/*.{ts,tsx}"],
      exclude: [
        "src/shared/ui/**",
        "src/app/**",
        "src/studio/**",
        "src/**/cms/**",
        // Static copy and sample data: nothing to execute.
        "src/**/model/*-content.ts",
        "src/**/model/sample-*.ts",
        "src/**/*.test.*",
      ],
      thresholds: {
        "src/features/**/model/**": { lines: 80, functions: 80, branches: 80, statements: 80 },
        "src/features/**/notifiers/**": { lines: 80, functions: 80, branches: 80, statements: 80 },
        "src/shared/lib/**": { lines: 80, functions: 80, branches: 80, statements: 80 },
      },
    },
  },
})
