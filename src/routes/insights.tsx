import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { ArrowRight, BookOpen } from "lucide-react";

export const Route = createFileRoute("/insights")({
  component: Insights,
  head: () => ({
    meta: [
      { title: "Insights — Felicitous Tours & Travels Ltd" },
      { name: "description", content: "Notes on premium travel, visa strategy and corporate retreats from Oluwaseun Bowoto, Founder of Felicitous Tours & Travels." },
      { property: "og:title", content: "Insights, Felicitous Tours & Travels" },
      { property: "og:description", content: "Editorial notes from the founder's desk." },
      { property: "og:url", content: "/insights" },
    ],
    links: [{ rel: "canonical", href: "/insights" }],
  }),
});

function Insights() {
  return (
    <SiteLayout>
      <section className="bg-cream-deep/30 pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <p className="text-[11px] uppercase tracking-[0.3em] text-gold">Insights</p>
          <h1 className="mt-5 font-serif text-4xl md:text-6xl lg:text-7xl text-navy leading-[1.05] max-w-4xl">
            Notes from the founder's desk.
          </h1>
          <p className="mt-6 max-w-2xl text-navy/70 text-lg leading-relaxed">
            Perspective on premium travel, visa strategy, corporate retreat design and the
            questions our clients ask most often. Written by{" "}
            <span className="italic">Oluwaseun Bowoto, Founder, Felicitous Tours & Travels.</span>
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 md:px-10 py-20">
        <div className="border border-dashed border-navy/20 bg-cream p-10 md:p-16 text-center">
          <BookOpen className="mx-auto text-gold" size={32} strokeWidth={1.4} />
          <h2 className="mt-6 font-serif text-2xl md:text-3xl text-navy">The library is being written.</h2>
          <p className="mt-4 max-w-xl mx-auto text-navy/65">
            Our first pieces are in draft. Subscribe by starting a conversation with us and
            we'll send the opening essays as they publish.
          </p>
          <Link to="/contact" className="mt-8 inline-flex items-center gap-2 bg-navy text-cream px-7 py-3.5 text-[12px] uppercase tracking-[0.2em] hover:bg-navy-deep">
            Get in touch <ArrowRight size={13} />
          </Link>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-8">
          {[0, 1, 2].map((i) => (
            <article key={i} className="opacity-40">
              <div className="aspect-[4/3] bg-cream-deep/70 border border-border" />
              <p className="mt-5 text-[11px] uppercase tracking-[0.25em] text-navy/50">
                Coming soon · By Oluwaseun Bowoto
              </p>
              <h3 className="mt-3 font-serif text-xl text-navy leading-snug">Article title forthcoming</h3>
              <p className="mt-2 text-sm text-navy/60">Excerpt of the piece will appear here once published.</p>
            </article>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}