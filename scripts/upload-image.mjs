import { execFileSync } from "node:child_process";
import { readFileSync, statSync } from "node:fs";
import { extname } from "node:path";
import { fileURLToPath } from "node:url";

// Usage: node scripts/upload-image.mjs local.webp comics/title/cover.webp [--check]
const [, , file, key, mode] = process.argv;
if (
  !file ||
  !/^(comics|users|advertisements)\/(?:[\w-]+\/)*[\w-]+\.(webp|avif|jxl)$/.test(
    key,
  ) ||
  (mode !== undefined && mode !== "--check")
) {
  throw new Error(
    "Expected a file and a destination under comics/, users/ or advertisements/.",
  );
}
const limit = 2 * 1024 * 1024;
const stat = statSync(file);
if (!stat.isFile() || stat.size > limit) {
  throw new Error("Expected a regular file up to 2 MiB.");
}
const data = readFileSync(file);
const tag = (offset) => data.toString("latin1", offset, offset + 4);
const signatures = {
  ".webp":
    tag(0) === "RIFF" &&
    tag(8) === "WEBP" &&
    ["VP8 ", "VP8L", "VP8X"].includes(tag(12)),
  ".avif": tag(4) === "ftyp" && ["avif", "avis"].includes(tag(8)),
  ".jxl":
    data.subarray(0, 2).toString("hex") === "ff0a" ||
    data.subarray(0, 12).toString("hex") === "0000000c4a584c200d0a870a",
};
const extension = extname(key);
if (
  data.length > limit ||
  data.length < 16 ||
  extname(file).toLowerCase() !== extension ||
  !signatures[extension]
) {
  throw new Error(
    "Expected matching WebP, AVIF or JPEG XL content and extension.",
  );
}
if (mode !== "--check") {
  const wrangler = fileURLToPath(
    new URL(
      "../apps/api/node_modules/wrangler/bin/wrangler.js",
      import.meta.url,
    ),
  );
  execFileSync(
    process.execPath,
    [
      wrangler,
      "r2",
      "object",
      "put",
      `hyse-images/${key}`,
      "--remote",
      "--pipe",
      "--content-type",
      `image/${extension.slice(1)}`,
    ],
    { input: data, stdio: ["pipe", "inherit", "inherit"] },
  );
}
