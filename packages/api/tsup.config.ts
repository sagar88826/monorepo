import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts", "src/router.ts"],
  format: ["cjs", "esm"],
  dts: true,
  clean: true,
  external: ["@trpc/server"],
});
