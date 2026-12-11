import { notFound } from "next/navigation";
import { getSnippetById } from "@/lib/services/snippetsService";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@/components/ui/code-block";
import { FavoritesButton } from "@/components/favorites-button";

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
      <div className="flex items-center justify-between">
        <h1 className="text-[32px] leading-[1.2] mb-5">{snippet.title}</h1>
        <FavoritesButton snippetId={snippet.id}></FavoritesButton>
      </div>
      <p className="text-base my-3 text-foreground">{snippet.description}</p>

      <CodeBlock className="border-primary bg-white">
        <CodeBlockHeader>
          <CodeBlockTitle className="text-white bg-[#312e81] px-2 rounded-md">
            {snippet.language}
          </CodeBlockTitle>
          <CodeBlockActions>
            <CodeBlockCopyButton value={snippet.code} />
          </CodeBlockActions>
        </CodeBlockHeader>
        <CodeBlockContent>{snippet.code}</CodeBlockContent>
      </CodeBlock>

      <p className="text-base my-3">
        <Link href="/snippets" className={buttonVariants()}>
          Back
        </Link>
      </p>
    </main>
  );
}
