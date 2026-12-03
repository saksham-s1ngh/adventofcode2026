import { readFile } from "node:fs/promises";
import path from "node:path";

const filePath = path.join(import.meta.dirname, "input.txt");

async function findTopThreeID(): Promise<void> {
  let data = "";
  try {
    data = await readFile(filePath, "utf8");
  } catch (err) {
    console.error("Error reading file:", err);
  }
}

findTopThreeID();
