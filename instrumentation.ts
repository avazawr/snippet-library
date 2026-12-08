export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { default: db } = await import("./lib/db");

    db.exec(`
      CREATE TABLE IF NOT EXISTS snippets (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        language TEXT NOT NULL,
        description TEXT NOT NULL,
        code TEXT NOT NULL
        );
    `);
  }
}
