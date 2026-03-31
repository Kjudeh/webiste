import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog — Karam Judeh",
  description: "Writing on product management, AI strategy, IoT, and digital transformation.",
};

export default function BlogPage() {
  return (
    <main className="pt-32 pb-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-3xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-700 transition-colors mb-10"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M19 12H5M5 12l7-7M5 12l7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Home
        </Link>

        <p className="text-xs font-semibold text-zinc-400 tracking-widest uppercase mb-4">Blog</p>
        <h1 className="text-4xl font-bold text-zinc-900 mb-4">Writing</h1>
        <p className="text-zinc-500 leading-relaxed mb-12">
          Occasional writing on product management, AI strategy, IoT systems, and digital
          transformation. More posts coming soon.
        </p>

        <div className="border border-zinc-100 rounded-xl p-8 text-center">
          <p className="text-zinc-400 text-sm">No posts yet — check back soon.</p>
        </div>
      </div>
    </main>
  );
}
