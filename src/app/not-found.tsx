import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found | Costa Menu",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 text-center">
      <h1 className="font-serif text-4xl font-bold text-brand-dark">Page not found</h1>
      <p className="mt-3 leading-8">That page is not on the menu. Try the full Costa menu with UK prices instead.</p>
      <Link href="/" className="mt-6 inline-block rounded-full bg-brand px-6 py-2.5 font-semibold text-white hover:bg-brand-dark">
        Costa Menu With Prices
      </Link>
    </div>
  );
}
