"use client";

import Link from "next/link";
import { useState } from "react";
import type { Snippet } from "@/lib/services/snippetsService";
import { buttonVariants } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FavoritesButton } from "@/components/favorites-button";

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
      <div className="flex flex-wrap gap-3 items-center justify-between mb-5">
        <div className="flex gap-2 items-center">
          <Label htmlFor="language">Language</Label>
          <Select
            value={language}
            onValueChange={(value) => setLanguage(value ?? "all")}
          >
            <SelectTrigger className="w-[180px] bg-white">
              <SelectValue placeholder="Filter by language" />
            </SelectTrigger>
            <SelectContent>
              {languages.map((item) => (
                <SelectItem key={item} value={item}>
                  {item === "all" ? "All" : item}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <Link href="/snippets/new" className={buttonVariants()}>
          New snippet
        </Link>
      </div>

      {visible.length === 0 ? (
        <p className="state-message">No snippets match this filter.</p>
      ) : (
        visible.map((snippet) => (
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
      )}
    </div>
  );
}
