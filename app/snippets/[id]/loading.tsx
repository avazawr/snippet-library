import { getAllSnippets } from "@/lib/services/snippetsService";

export default function SnippetsPage() {
  const deliveries = getAllSnippets();

  return (
    <main className="max-w-[1000px] mx-auto my-[55px] px-6">
      <h1 className="text-2xl mb-3">All Snippets</h1>
      <p className="text-base my-3 text-foreground">Loading...</p>
    </main>
  );
}
