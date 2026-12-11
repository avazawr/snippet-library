"use client";

import { Snippet } from "@/lib/services/snippetsService";
import Link from "next/link";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FavoritesButton } from "@/components/favorites-button";
import { useFavoritesStore } from "@/lib/stores/favoritesStore";
import { useEffect, useState } from "react";
import { fetchSnippetsByIds } from "../actions";

export default function FavoritesList() {
  const snippetsIds = useFavoritesStore((state) => state.snippetsIds);

  const [snippets, setSnippets] = useState<Snippet[]>([]);

  useEffect(() => {
    async function loadSnippets() {
      const data = await fetchSnippetsByIds(snippetsIds);
      setSnippets(data);
    }

    loadSnippets();
  }, [snippetsIds]);

  return snippets.length === 0 ? (
    <p className="state-message">No snippets are in favorites.</p>
  ) : (
    snippets.map((snippet) => (
      <Link
        key={snippet.id}
        className="font-semibold no-underline block"
        href={`/snippets/${snippet.id}`}
      >
        <Card className="mb-[10px]">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>{snippet.title}</CardTitle>
              <div className="flex items-center gap-2">
                <Badge variant="secondary">{snippet.language}</Badge>
                <FavoritesButton snippetId={snippet.id}></FavoritesButton>
              </div>
            </div>
          </CardHeader>
          <CardContent className="text-muted-foreground">
            {snippet.description}
          </CardContent>
        </Card>
      </Link>
    ))
  );
}
