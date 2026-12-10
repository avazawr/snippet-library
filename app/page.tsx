import Link from "next/link";
import Image from "next/image";
import { buttonVariants } from "@/components/ui/button";

export default function HomePage() {
  return (
    <main className="max-w-[1000px] mx-auto my-[55px] px-6">
      <h1 className="text-[32px] leading-[1.2] mb-5">Code Snippet Library</h1>
      <Image
        src="/pic.jpg"
        alt="A courier on a delivery"
        width={200}
        height={200}
        loading="eager"
      />

      <p className="my-3 text-foreground">All your snippets in one place.</p>

      <Link href="/snippets" className={buttonVariants()}>
        View all snippets
      </Link>
    </main>
  );
}
