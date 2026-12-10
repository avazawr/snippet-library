import Link from "next/link";
import Image from "next/image";

export default function HomePage() {
  return (
    <main className="max-w-[1000px] mx-auto my-[55px] px-6">
      <h1 className="text-[32px] leading-[1.2] mb-5">Code Snippet Library</h1>
      <Image
        src="/pic.jpg"
        alt="A courier on a delivery"
        width={200}
        height={200}
      />

      <p className="my-3 text-muted">All your snippets in one place.</p>

      <Link
        className="inline-block bg-primary text-white px-[22px] py-[11px] rounded-lg mt-3 transition-colors duration-200 hover:bg-primary-hover"
        href="/snippets"
      >
        View all snippets
      </Link>
    </main>
  );
}
