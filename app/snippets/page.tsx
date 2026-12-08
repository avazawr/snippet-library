import {
  getAllLanguages,
  getAllSnippets,
} from "@/lib/services/snippetsService";
import Link from "next/link";
import SnippetsFilter from "./snippets_filter";

export default function SnippetsPage() {
  const snippets = getAllSnippets();
  const languages = getAllLanguages();

  return (
    <main>
      <h1>All Snippets</h1>

      <SnippetsFilter snippets={snippets} languages={["all", ...languages]} />
    </main>
  );
}
