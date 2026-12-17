import { spawn } from "node:child_process";
import { once } from "node:events";
import { mkdtempDisposableSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

// A stopped Worker can keep its name in Miniflare's registry for 90 seconds.
// Share a fresh registry unless the caller already chose one.
using registry = process.env.CLOUDFLARE_DEV_REGISTRY_PATH
  ? null
  : mkdtempDisposableSync(join(tmpdir(), "hyse-workers-"));
if (registry) {
  process.env.CLOUDFLARE_DEV_REGISTRY_PATH = registry.path;
}

// pnpm can be installed as a JavaScript entry point or a standalone binary.
const pnpm = process.env.npm_execpath;
const args = process.argv.slice(2);
const [command, ...params] = /\.[cm]?js$/.test(pnpm)
  ? [process.execPath, pnpm, ...args]
  : [pnpm, ...args];

const workers = spawn(command, params, { stdio: "inherit" });
for (const signal of ["SIGINT", "SIGTERM"]) {
  process.once(signal, () => workers.kill(signal));
}
const [code] = await once(workers, "exit");
process.exitCode = code ?? 1;
