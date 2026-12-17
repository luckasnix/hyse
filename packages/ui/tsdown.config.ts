import { defineConfig } from "tsdown";

const tsdownConfig = defineConfig({
  entry: { index: "src/index.ts" },
  format: "esm",
  platform: "neutral",
  target: "es2022",
  dts: true,
  fixedExtension: false,
  unbundle: true,
});

export default tsdownConfig;
