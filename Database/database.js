import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";
import path from "node:path";

const db = new DatabaseSync(path.join(import.meta.dirname, "tasks.db"));
const rf = readFileSync(path.join(import.meta.dirname, "schema.sql"), "utf-8");

db.exec("PRAGMA foreign_keys = ON;")

db.exec(rf);

export { db };