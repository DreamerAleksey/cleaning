import {
  cpSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { execFileSync } from "node:child_process";
import { join } from "node:path";
import { cwd } from "node:process";

const PRODUCTION_URL = "https://h2oclean.by";

const root = cwd();
const deployDir = join(root, "deploy", "cleaning");
const standaloneDir = join(root, ".next", "standalone");
const staticDir = join(root, ".next", "static");
const publicDir = join(root, "public");
const prerenderedDir = join(root, ".next", "server", "app");
const envCandidates = [join(root, ".env.production"), join(root, ".env.local")];

function findStandaloneAppRoot(dir) {
  const serverPath = join(dir, "server.js");
  if (existsSync(serverPath) && statSync(serverPath).isFile()) {
    return dir;
  }

  for (const entry of readdirSync(dir)) {
    if (entry === "node_modules") continue;
    const fullPath = join(dir, entry);
    if (!statSync(fullPath).isDirectory()) continue;
    const nested = findStandaloneAppRoot(fullPath);
    if (nested) return nested;
  }

  return null;
}

for (const path of [standaloneDir, staticDir, publicDir]) {
  if (!existsSync(path)) {
    throw new Error(`Required build artifact is missing: ${path}`);
  }
}

// NEXT_PUBLIC_* values are inlined at build time, so a localhost URL here means
// canonical/sitemap/OG on production would point to localhost.
for (const file of ["sitemap.xml.body", "robots.txt.body", "llms.txt.body", "index.html"]) {
  const path = join(prerenderedDir, file);
  if (!existsSync(path)) continue;
  if (readFileSync(path, "utf8").includes("localhost")) {
    throw new Error(
      `${file} contains "localhost". Run "npm run deploy:build" (it sets NEXT_PUBLIC_SITE_URL=${PRODUCTION_URL}).`,
    );
  }
}

const appRoot = findStandaloneAppRoot(standaloneDir);
if (!appRoot) {
  throw new Error(`Could not find server.js under ${standaloneDir}`);
}

const sharpDir = join(appRoot, "node_modules", "@img");
const sharpBinaries = existsSync(sharpDir) ? readdirSync(sharpDir) : [];
if (!sharpBinaries.includes("sharp-wasm32")) {
  console.warn(
    "WARNING: @img/sharp-wasm32 is not in the bundle. next/image will fail on the Linux host " +
      "(only macOS sharp binaries are present). Run: npm install --cpu=wasm32 @img/sharp-wasm32",
  );
}

rmSync(deployDir, { force: true, recursive: true });
mkdirSync(join(deployDir, ".next"), { recursive: true });

cpSync(appRoot, deployDir, { recursive: true });
cpSync(staticDir, join(deployDir, ".next", "static"), { recursive: true });
cpSync(publicDir, join(deployDir, "public"), { recursive: true });

// ISPmanager (hoster.by) starts Node.js apps via `npm run ispmanager-custom-command`
// and injects that script into package.json; re-uploading would otherwise drop it.
const deployPackagePath = join(deployDir, "package.json");
const deployPackage = JSON.parse(readFileSync(deployPackagePath, "utf8"));
deployPackage.scripts = {
  start: "node server.js",
  "ispmanager-custom-command": "node server.js",
};
writeFileSync(deployPackagePath, `${JSON.stringify(deployPackage, null, 2)}\n`);

const envSource = envCandidates.find((path) => existsSync(path));
if (envSource) {
  // FTP-only hosts: ship a runtime .env next to server.js (do not commit secrets).
  const env = readFileSync(envSource, "utf8")
    .split("\n")
    .filter((line) => !line.startsWith("NEXT_PUBLIC_SITE_URL="))
    .concat(`NEXT_PUBLIC_SITE_URL=${PRODUCTION_URL}`, "")
    .join("\n");
  writeFileSync(join(deployDir, ".env"), env);
  console.log(`Copied ${envSource.split(/[\\/]/).pop()} → deploy/cleaning/.env`);
} else {
  console.warn("No .env.production or .env.local found. Upload .env to the server root manually.");
}

// One archive avoids partial uploads of ~1400 files through the web file manager.
const archivePath = join(root, "deploy", "cleaning.zip");
rmSync(archivePath, { force: true });
execFileSync("zip", ["-rqX", archivePath, "."], { cwd: deployDir });

console.log(`Standalone app root: ${appRoot}`);
console.log(`Prepared deploy files in ${deployDir}`);
console.log(`Archive for upload: ${archivePath}`);
console.log("Start command on the host: node server.js");
