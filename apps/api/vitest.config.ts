import { cloudflareTest } from "@cloudflare/vitest-plugin";
import { defineConfig } from "vitest/config";

const vitestConfig = defineConfig({
  plugins: [
    cloudflareTest({
      wrangler: { configPath: "./wrangler.jsonc" },
      remoteBindings: false,
    }),
  ],
  test: {
    coverage: {
      provider: "istanbul",
      include: ["./src/**/*.ts"],
      exclude: ["./src/**/generated/**", "./src/**/mocks/**"],
    },
    restoreMocks: true,
    name: "workerd",
    include: ["./test/**/*.test.ts"],
    watch: false,
  },
});

export default vitestConfig;
