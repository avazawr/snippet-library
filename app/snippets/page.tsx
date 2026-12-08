import {
  getAllLanguages,
  getAllSnippets,
} from "@/lib/services/snippetsService";
import Link from "next/link";
import SnippetsFilter from "./snippets_filter";

export default async function SnippetsPage() {
  const snippets = await getAllSnippets();
  const languages = await getAllLanguages();

  return (
    <main>
      <h1>All Snippets</h1>

      <SnippetsFilter snippets={snippets} languages={["all", ...languages]} />
    </main>
  );
}
