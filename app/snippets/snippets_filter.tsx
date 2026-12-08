"use client";

import Link from "next/link";
import { useState } from "react";
import type { Snippet } from "@/lib/services/snippetsService";

export default function SnippetsFilter({
  snippets,
  languages,
}: {
  snippets: Snippet[];
  languages: string[];
}) {
  const [language, setLanguage] = useState<(typeof languages)[number]>("all");

  const visible =
    language === "all"
      ? snippets
      : snippets.filter((snippet) => snippet.language === language);

  return (
    <div>
      <div className="toolbar">
        <div className="filter-control">
          <label htmlFor="language-filter">Language</label>
          <select
            id="language-filter"
            value={language}
            onChange={(event) =>
              setLanguage(event.target.value as (typeof languages)[number])
            }
          >
            {languages.map((value) => (
              <option key={value} value={value}>
                {value === "all" ? "All" : value}
              </option>
            ))}
          </select>
        </div>
        {
          <Link className="button-link" href="/snippets/new">
            New snippet
          </Link>
        }
      </div>

      {visible.length === 0 ? (
        <p className="state-message">No snippets match this filter.</p>
      ) : (
        <ul className="snippet-list">
          {visible.map((snippet) => (
            <li key={snippet.id}>
              <Link href={`/snippets/${snippet.id}`}>
                {snippet.title} ({snippet.language})
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
