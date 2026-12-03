import { readFile } from "node:fs/promises";
import path from "node:path";

const filePath: string = path.join(import.meta.dirname, "input.txt");

async function findTopThreeID(): Promise<void> {
  let data: string = "";
  try {
    data = await readFile(filePath, "utf8");
  } catch (err) {
    console.error("Error reading file:", err);
  }

  // Split lines and filter out empty strings
  const id_list: string[] = data.split("\n").filter((id) => id.trim() !== "");

  // 1. Build frequency map
  // I first used a custom object ( { [key: string]: number} )
  //  then found "Record" exists.
  const id_occurence_count: { [id: string]: number } = {};
  for (let crate_id of id_list) {
    if (id_occurence_count.hasOwnProperty(crate_id)) {
      id_occurence_count[crate_id] += 1;
    } else {
      id_occurence_count[crate_id] = 1;
    }
  }

  const sortedDictionary = Object.entries(id_occurence_count)
    .sort((a, b) => b[1] - a[1])
    .reduce((acc, [key, value]) => ({ ...acc, [key]: value }), {});
  console.log(sortedDictionary);
}

findTopThreeID();
