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
  const idList: string[] = data.split("\n").filter((id) => id.trim() !== "");

  // 1. Build frequency map
  // I first used a custom object ( { [key: string]: number} )
  //  then found "Record" exists.
  /*
  const id_occurence_count: { [id: string]: number } = {};
  for (let crate_id of id_list) {
    if (id_occurence_count.hasOwnProperty(crate_id)) {
      id_occurence_count[crate_id] += 1;
    } else {
      id_occurence_count[crate_id] = 1;
    }
  }
  */
  const idCounts: Record<string, number> = {};
  for (const id of idList) {
    idCounts[id] = (idCounts[id] ?? 0) + 1;
  }

  /*
  const topThreeID = Object.entries(idCounts)
    .sort(([, countA], [, countB]) => countB - countA)
    .slice(0, 3)
    .map(([id]) => id);

  let productOfTopThree = 1;
  for (let id of topThreeID) {
    productOfTopThree *= Number(id);
  }

  const bottomThreeID = Object.entries(idCounts)
    .sort(([, countA], [, countB]) => countB - countA)
    .slice(-3)
    .map(([id]) => id);

  let productOfBottomThree = 1;
  for (let id of bottomThreeID) {
    productOfBottomThree *= Number(id);
  }
  */
  const sortedIdList = Object.entries(idCounts)
    .sort(([, countA], [, countB]) => countA - countB)
    .map(([id]) => Number(id));

  let productOfTopThree = 1;
  let productOfBottomThree = 1;
  for (let id of sortedIdList.slice(-3)) {
    productOfTopThree *= id;
  }
  for (let id of sortedIdList.slice(0, 3)) {
    productOfBottomThree *= id;
  }

  console.log(
    `Product of top3: ${productOfTopThree}\nProduct of last3: ${productOfBottomThree}`,
  );
}

findTopThreeID();
