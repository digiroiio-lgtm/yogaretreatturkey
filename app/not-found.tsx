import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true }
};

export default function NotFound() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-24 text-center">
      <h1 className="text-4xl font-semibold tracking-tight text-stone-900">Page not found</h1>
      <p className="mt-4 text-stone-600">
        The page you are looking for does not exist. Try one of these instead:
      </p>
      <ul className="mt-6 space-y-2 text-stone-700">
        <li><Link className="underline" href="/retreats">Browse yoga retreats in Turkey</Link></li>
        <li><Link className="underline" href="/yoga-retreats/turkey">Explore Turkey destinations</Link></li>
        <li><Link className="underline" href="/blog">Read the blog</Link></li>
        <li><Link className="underline" href="/guides">Beginner guides</Link></li>
      </ul>
    </div>
  );
}
