// Bundles the site into dist/ with esbuild. `node build.mjs --watch` for development.
import { build, context } from "esbuild";
import { cpSync, mkdirSync, rmSync } from "node:fs";

const watch = process.argv.includes("--watch");
rmSync("dist", { recursive: true, force: true });
mkdirSync("dist/assets", { recursive: true });
cpSync("public", "dist", { recursive: true });
cpSync("index.html", "dist/index.html");

const options = {
  entryPoints: { main: "src/main.ts" },
  bundle: true,
  minify: !watch,
  sourcemap: watch,
  format: "esm",
  target: ["es2020"],
  outdir: "dist/assets",
  logLevel: "info",
};
if (watch) { await (await context(options)).watch(); console.log("watching…"); }
else await build(options);
