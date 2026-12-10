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
    <main className="max-w-[1000px] mx-auto my-[55px] px-6">
      <h1 className="text-[32px] leading-[1.2] mb-5">All Snippets</h1>

      <SnippetsFilter snippets={snippets} languages={["all", ...languages]} />
    </main>
  );
}
