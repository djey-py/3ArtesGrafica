import { defineConfig } from "@playwright/test";
import chromium from "@sparticuz/chromium";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { createRequire } from "node:module";
import { brotliDecompressSync } from "node:zlib";
import { execFileSync } from "node:child_process";

// The npm-packaged headless browser avoids a separate browser CDN download.
const require = createRequire(import.meta.url);
const libRoot = mkdtempSync(join(tmpdir(), "hn-browser-"));
const packageRoot = dirname(dirname(require.resolve("@sparticuz/chromium")));
const archive = join(libRoot, "libraries.tar");
writeFileSync(
  archive,
  brotliDecompressSync(readFileSync(join(packageRoot, "bin/al2023.tar.br"))),
);
execFileSync("tar", ["xf", archive, "-C", libRoot]);
const baseURL = process.env.TEST_BASE_URL || "http://127.0.0.1:5173";
export default defineConfig({
  testDir: "./tests",
  fullyParallel: false,
  workers: 1,
  use: {
    baseURL,
    reducedMotion: "reduce",
    launchOptions: {
      executablePath: await chromium.executablePath(),
      args: chromium.args.filter(
        (arg) =>
          ![
            "--disable-web-security",
            "--allow-running-insecure-content",
          ].includes(arg),
      ),
      env: {
        ...process.env,
        LD_LIBRARY_PATH: `${join(libRoot, "lib")}:${process.env.LD_LIBRARY_PATH || ""}`,
      },
    },
  },
  webServer: process.env.TEST_BASE_URL
    ? undefined
    : {
        command: "npm run dev -- --port 5173",
        url: baseURL,
        reuseExistingServer: true,
      },
  projects: [
    { name: "desktop", use: { viewport: { width: 1440, height: 1000 } } },
    {
      name: "mobile",
      use: {
        viewport: { width: 390, height: 844 },
        isMobile: true,
        hasTouch: true,
      },
    },
  ],
  reporter: [["list"]],
});
