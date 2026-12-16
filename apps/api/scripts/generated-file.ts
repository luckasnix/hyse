import { mkdir, readFile, writeFile } from "node:fs/promises";

export async function writeOrCheck(file: URL, source: string, command: string) {
  if (process.argv.includes("--check")) {
    const existing = await readFile(file, "utf8");
    if (existing.replaceAll("\r\n", "\n") !== source) {
      throw new Error(
        `Generated file is stale. Run pn -C apps/api ${command}.`,
      );
    }
    return;
  }

  await mkdir(new URL(".", file), { recursive: true });
  await writeFile(file, source);
}
