import { mergeConfig } from "vitest/config";
import baseConfig from "./vitest.config";

// Checks of the finished site, run by `npm run check:search`.
const config = mergeConfig(baseConfig, { test: { testTimeout: 30_000 } });
config.test.include = ["seo/**/*.test.ts"];

export default config;
