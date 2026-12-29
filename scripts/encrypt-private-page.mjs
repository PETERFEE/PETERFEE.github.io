import { readFile, writeFile } from "node:fs/promises";
import { dirname, isAbsolute, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { encryptContent } from "../lib/private-crypto.mjs";
import { createPrivateCredential } from "../lib/private-access.mjs";

const password = process.env.PRIVATE_PAGE_PASSWORD;
const username = process.env.PRIVATE_PAGE_USERNAME;
if (!password) throw new Error("Set PRIVATE_PAGE_PASSWORD before encrypting the page.");
if (!username?.trim()) throw new Error("Set PRIVATE_PAGE_USERNAME before encrypting the page.");
const source = new URL("../.private/content.json", import.meta.url);
const content = JSON.parse(await readFile(source, "utf8"));
const privateDirectory = dirname(fileURLToPath(source));

function privateFile(path) {
  const absolute = resolve(privateDirectory, path);
  const within = relative(privateDirectory, absolute);
  if (!within || within.startsWith("..") || isAbsolute(within)) {
    throw new Error("Project source files must be inside .private/.");
  }
  return absolute;
}
if (
  typeof content.title !== "string" ||
  !Array.isArray(content.paragraphs) ||
  !content.paragraphs.every((paragraph) => typeof paragraph === "string")
) {
  throw new Error("Content must contain a title string and a paragraphs array of strings.");
}
if (content.projects !== undefined) {
  if (!Array.isArray(content.projects)) throw new Error("Projects must be an array.");
  content.projects = await Promise.all(content.projects.map(async (project) => {
    if (typeof project.title !== "string" || typeof project.description !== "string" || typeof project.htmlFile !== "string") {
      throw new Error("Each project needs title, description, and htmlFile strings.");
    }
    const htmlPath = privateFile(project.htmlFile);
    let html = await readFile(htmlPath, "utf8");
    for (const asset of project.assets ?? []) {
      if (typeof asset.path !== "string" || !/^image\/(jpeg|png|webp|gif)$/.test(asset.mimeType)) {
        throw new Error("Project assets need a path and a supported image mimeType.");
      }
      const assetPath = privateFile(relative(privateDirectory, resolve(dirname(htmlPath), asset.path)));
      const data = await readFile(assetPath);
      if (!html.includes(asset.path)) throw new Error(`Asset reference missing from HTML: ${asset.path}`);
      html = html.replaceAll(asset.path, `data:${asset.mimeType};base64,${data.toString("base64")}`);
    }
    return { title: project.title, description: project.description, html };
  }));
}
const encrypted = await encryptContent(JSON.stringify(content), createPrivateCredential(username, password));
await writeFile(new URL("../data/private-content.json", import.meta.url), `${JSON.stringify(encrypted, null, 2)}\n`);
console.log("Private page encrypted. Only data/private-content.json is needed for deployment.");
