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
    <main className="max-w-[1000px] mx-auto my-[55px] px-6">
      <h1 className="text-[32px] leading-[1.2] mb-5">Snippet {id}</h1>
      <h2 className="text-2xl mb-3">{snippet.title}</h2>
      <p className="text-base my-3 text-muted">{snippet.description}</p>

      <code className="relative">
        <div className="inline-block absolute top-[4px] left-[4px] px-2 py-[3px] text-xs font-semibold font-[family-name:var(--font-jetbrains-mono)] text-white bg-[#312e81] border border-[#4338ca] rounded-md tracking-[0.02em]">
          {snippet.language}
        </div>
        <pre className="block border border-primary rounded-md pt-8 px-1 pb-1 font-[family-name:var(--font-jetbrains-mono)]">
          {snippet.code}
        </pre>
      </code>
      <p className="text-base my-3 text-muted">
        <Link
          className="inline-block bg-primary text-white px-[22px] py-[11px] rounded-lg mt-3 transition-colors duration-200 hover:bg-primary-hover"
          href="/snippets"
        >
          Back
        </Link>
      </p>
    </main>
  );
}
