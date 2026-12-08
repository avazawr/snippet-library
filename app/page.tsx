import Link from "next/link";
import Image from "next/image";

export default function HomePage() {
  return (
    <main>
      <h1>Code Snippet Library</h1>
      <Image
        src="/pic.jpg"
        alt="A courier on a delivery"
        width={200}
        height={200}
      />

      <p>All your snippets in one place.</p>

      <Link href="/snippets">View all snippets</Link>
    </main>
  );
}
