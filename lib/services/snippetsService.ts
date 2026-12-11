import db from "@/lib/db";

export type Snippet = {
  id: string;
  title: string;
  language: string;
  description: string;
  code: string;
};

type SnippetRow = {
  id: number;
  title: string;
  language: string;
  description: string;
  code: string;
};

function mapSnippet(row: SnippetRow): Snippet {
  return {
    id: String(row.id),
    title: row.title,
    language: row.language,
    description: row.description,
    code: row.code,
  };
}

export async function getAllSnippets(): Promise<Snippet[]> {
  const rows = db.prepare("SELECT * FROM snippets").all() as SnippetRow[];
  return rows.map(mapSnippet);
}

export async function getSnippetsByIds(
  snippetsIds: string[],
): Promise<Snippet[]> {
  if (snippetsIds.length === 0) return [];

  const placeholders = snippetsIds.map(() => "?").join(", ");

  const rows = db
    .prepare(`SELECT * FROM snippets WHERE id IN (${placeholders})`)
    .all(...snippetsIds) as SnippetRow[];

  return rows.map(mapSnippet);
}

export async function getSnippetById(id: string): Promise<Snippet | null> {
  const row = db.prepare("SELECT * FROM snippets WHERE id = ?").get(id) as
    | SnippetRow
    | undefined;

  return row ? mapSnippet(row) : null;
}

export async function getAllLanguages(): Promise<string[]> {
  const languages = db
    .prepare("SELECT DISTINCT language FROM snippets ORDER BY language")
    .all() as { language: string }[];

  return languages.map((row) => row.language);
}

export function createSnippet(
  snippet: Pick<Snippet, "title" | "language" | "description" | "code">,
): Snippet {
  const row = db
    .prepare(
      `INSERT INTO snippets (title, language, description, code)
       VALUES (?, ?, ?, ?)
       RETURNING *`,
    )
    .get(
      snippet.title,
      snippet.language,
      snippet.description,
      snippet.code,
    ) as SnippetRow;

  return mapSnippet(row);
}
