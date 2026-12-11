import FavoritesList from "./favoritesList";

export default async function SnippetsPage() {
  return (
    <main className="max-w-[1000px] mx-auto my-[55px] px-6">
      <h1 className="text-[32px] leading-[1.2] mb-5">Favorites</h1>

      <FavoritesList></FavoritesList>
    </main>
  );
}
