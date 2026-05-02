import { glob, readFile, writeFile } from "node:fs/promises";

const fileList = await glob("components/**/*.tsx");

for await (const file of fileList) {
  console.log(`Processing ${file}...`);

  const content = await readFile(file, "utf-8");

  const newContent = content
    .replaceAll(/@\/lib\//g, "../../lib/")
    .replaceAll(/@\/components\//g, "../");

  writeFile(file, newContent, "utf-8");
}
