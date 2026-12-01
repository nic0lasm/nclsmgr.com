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
    // Service courrier construit par esbuild (pnpm build:courrier).
    "dist/**",
    // Jeu construit ailleurs (scripts/importer-jeu-praline.sh), fichiers minifiés.
    "public/praline/**",
  ]),
]);

export default eslintConfig;
