import { build } from "vite";
import { mkdir, rm } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const outdir = resolve(".test-dist");

await rm(outdir, { recursive: true, force: true });
await mkdir(outdir, { recursive: true });

await build({
  configFile: false,
  logLevel: "silent",
  build: {
    outDir: outdir,
    emptyOutDir: false,
    lib: {
      entry: {
        "providers/openai-compatible.test": resolve("src/providers/openai-compatible.test.ts"),
        "context/prompt-builder.test": resolve("src/context/prompt-builder.test.ts"),
        "review/parser.test": resolve("src/review/parser.test.ts")
      },
      formats: ["es"]
    },
    rollupOptions: {
      external: [/^node:/],
      output: {
        entryFileNames: "[name].js"
      }
    }
  }
});

const tests = ["providers/openai-compatible.test.js", "context/prompt-builder.test.js", "review/parser.test.js"];

for (const test of tests) {
  await import(pathToFileURL(resolve(outdir, test)).href);
}
