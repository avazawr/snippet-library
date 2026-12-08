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

const snippets: Snippet[] = [
  {
    id: "1",
    title: "CSS Grid Areas",
    language: "CSS",
    description: "Create a grid with named areas.",
    code: ".grid-container {\n  display: grid;\n  grid-template-areas:\n    'header header header'\n    'sidebar content content'\n    'footer footer footer'; \n  grid-gap: 10px;\n  background-color: #2196F3;\n  padding: 10px;\n}",
  },
  {
    id: "2",
    title: "Range of numbers",
    language: "JavaScript",
    description: "Build an array from a start value up to an end value.",
    code: "const range = (start, end) =>\n  Array.from({ length: end - start }, (_, i) => start + i);",
  },
  {
    id: "3",
    title: "Group by key",
    language: "TypeScript",
    description: "Turn a list into buckets keyed by one of its fields.",
    code: "function groupBy(items, key) {\n  return items.reduce((acc, item) => {\n    (acc[item[key]] ??= []).push(item);\n    return acc;\n  }, {});\n}",
  },
];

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

export async function getSnippetById(id: string): Promise<Snippet | null> {
  const row = db.prepare("SELECT * FROM snippets WHERE id = ?").get(id) as
    | SnippetRow
    | undefined;
  console.log(row);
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
