"use client";

import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";
import { useFavoritesStore } from "@/lib/stores/favoritesStore";

export function FavoritesButton({ snippetId }: { snippetId: string }) {
  const inFavorite = useFavoritesStore((state) =>
    state.snippetsIds.includes(snippetId),
  );
  const addToFavorites = useFavoritesStore((state) => state.addToFavorites);
  const removeFromFavorites = useFavoritesStore(
    (state) => state.removeFromFavorites,
  );

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        if (inFavorite) {
          removeFromFavorites(snippetId);
        } else {
          addToFavorites(snippetId);
        }
      }}
    >
      <Heart className={inFavorite ? "fill-red-500 text-red-500" : ""} />
    </Button>
  );
}
