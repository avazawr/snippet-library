import { getAllSnippets } from "@/lib/services/snippetsService";

export default function SnippetsPage() {
  const deliveries = getAllSnippets();

  return (
    <div>
      <h1>All Snippets</h1>
      <p>Loading...</p>
    </div>
  );
}
