import { notFound } from "next/navigation";
import { getSnippetById } from "@/lib/services/snippetsService";
import Link from "next/link";

export default async function SnippetDetailPage({
  params,
}: PageProps<"/snippets/[id]">) {
  const { id } = await params;
  const snippet = await getSnippetById(id);

  if (!snippet) {
    notFound();
  }

  return (
    <main>
      <h1>Snippet {id}</h1>
      <h2>{snippet.title}</h2>
      <p>{snippet.description}</p>

      <code>
        <div className="snippet__language">{snippet.language}</div>
        <pre>{snippet.code}</pre>
      </code>
      <p>
        <Link href="/snippets">Back</Link>
      </p>
    </main>
  );
}
