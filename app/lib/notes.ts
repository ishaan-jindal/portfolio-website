import { readFileSync } from "fs";
import { join } from "path";

export type Note = {
  text: string;
};

const filePath = join(process.cwd(), "data", "notes.json");

function loadNotes(): Note[] {
  return JSON.parse(readFileSync(filePath, "utf-8")) as Note[];
}

/** A random field note from the local pool (server components / RSC). */
export function getNote(): Note {
  const notes = loadNotes();
  return notes[Math.floor(Math.random() * notes.length)];
}
