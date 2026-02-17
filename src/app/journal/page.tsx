import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Journal — blākney",
  description: "Musings on brand, identity, business, and culture.",
};

const entries = [
  {
    title: "The Soulprint: Why Every Brand Has an Origin That Can't Be Copied",
    date: "Coming Soon",
    excerpt:
      "On the difference between brand identity and brand invention — and why uncovering what already exists is more powerful than creating from scratch.",
  },
  {
    title: "Identity Is the Durable Advantage",
    date: "Coming Soon",
    excerpt:
      "In the age of AI, execution is commoditized. What remains impossible to replicate is the human need, desire, or belief that made the brand necessary.",
  },
  {
    title: "Brand Strategy Is Not Marketing",
    date: "Coming Soon",
    excerpt:
      "Why treating brand as a marketing function limits growth — and what happens when it's treated as the DNA of the business instead.",
  },
];

export default function JournalPage() {
  return (
    <main className="min-h-screen pt-32 pb-24">
      <div className="max-w-3xl mx-auto px-6 md:px-12 text-center">
        {/* Back link */}
        <Link
          href="/"
          className="inline-block text-xs font-body text-offwhite/30 tracking-[0.2em] uppercase hover:text-offwhite/50 transition-colors mb-12"
        >
          &larr; Back
        </Link>

        <h1 className="section-heading font-body mb-4">
          Journal
        </h1>

        <p className="font-body text-offwhite/40 text-sm italic mb-16">
          Musings on brand, identity, business, and culture.
        </p>

        <div className="section-divider mb-12" />

        {/* Journal entries */}
        <div className="space-y-12 text-left">
          {entries.map((entry) => (
            <article key={entry.title} className="group">
              <p className="text-[10px] tracking-[0.2em] uppercase font-body text-offwhite/30 mb-2">
                {entry.date}
              </p>
              <h2 className="font-heading text-lg md:text-xl font-bold text-offwhite/80 mb-3 group-hover:text-warm-tan/80 transition-colors">
                {entry.title}
              </h2>
              <p className="font-body text-offwhite/40 text-sm leading-relaxed">
                {entry.excerpt}
              </p>
              <div className="section-divider mt-12" />
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
