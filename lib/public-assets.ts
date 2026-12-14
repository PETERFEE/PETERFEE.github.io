import "server-only";
import { existsSync } from "node:fs";
import { join } from "node:path";

/** Check optional local media before including it in the static export. */
export function publicAssetExists(path: string): boolean {
  return existsSync(join(process.cwd(), "public", path));
}
