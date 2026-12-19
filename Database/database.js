const rf = readFileSync(path.join(import.meta.dirname, "schema.sql"), "utf-8");

db.exec(rf);

export { db };