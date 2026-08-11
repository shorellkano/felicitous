import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/leadership")({
  component: Leadership,
  head: () => ({
    meta: [
      { title: "Leadership — Oluwaseun Bowoto, Founder & CEO" },
      { name: "description", content: "Meet Oluwaseun Bowoto, Founder and CEO of Felicitous Tours & Travels Ltd. Over 15 years in luxury and corporate travel management." },
      { property: "og:title", content: "Oluwaseun Bowoto, Founder, Felicitous Tours & Travels" },
      { property: "og:description", content: "Fifteen years of luxury travel, corporate retreats and complex international itineraries." },
      { property: "og:url", content: "/leadership" },
      { property: "og:image", content: "https://felicitous.lovable.app/ceo-hero.jpg" },
      { name: "twitter:image", content: "https://felicitous.lovable.app/ceo-hero.jpg" },
    ],
    links: [{ rel: "canonical", href: "/leadership" }],
  }),
});

function Leadership() {
  return (
    <SiteLayout>
      <section className="bg-cream-deep/30 pt-24 md:pt-32 pb-16">
        <div className="mx-auto max-w-7xl px-5 md:px-10 grid md:grid-cols-12 gap-10 md:gap-16 items-end">
          <div className="md:col-span-6 order-2 md:order-1">
            <p className="text-[11px] uppercase tracking-[0.3em] text-gold">Leadership</p>
            <h1 className="mt-4 font-serif text-5xl md:text-6xl lg:text-7xl text-navy leading-[1.02]">
              Oluwaseun<br/>Bowoto
            </h1>
            <div className="mt-4 h-[2px] w-16 bg-gold" />
            <p className="mt-4 text-navy/70 uppercase tracking-[0.2em] text-xs">
              Founder and CEO, Felicitous Tours & Travels Ltd
            </p>
          </div>
          <div className="md:col-span-6 order-1 md:order-2">
            <div className="aspect-[4/5] w-full max-w-md ml-auto overflow-hidden bg-cream">
              <img
                src="/ceo-hero.jpg"
                alt="Oluwaseun Bamgboye, CEO of Felicitous Travels"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 md:px-10 py-20 md:py-28">
        <div className="space-y-6 text-navy/85 text-lg md:text-xl leading-relaxed font-serif">
          <p>
            With over 15 years in the travel industry, Seun founded Felicitous Tours to
            eliminate stress from travel planning while delivering extraordinary experiences.
            Her expertise spans luxury travel, corporate retreats, and complex international
            itineraries.
          </p>
          <p>
            Under her leadership, Felicitous has become Lagos' most trusted name in premium
            travel management, serving individuals, families, and corporate clients across
            Nigeria and internationally.
          </p>
        </div>
      </section>

      <section className="bg-navy text-cream py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-5 md:px-10 text-center">
          <span className="font-serif text-gold text-6xl leading-none">&ldquo;</span>
          <blockquote className="font-serif text-2xl md:text-4xl leading-snug italic mt-2">
            Travel should never be a source of stress. It should be the part of life people
            look forward to most.
          </blockquote>
          <p className="mt-8 text-[11px] uppercase tracking-[0.3em] text-gold">
            Oluwaseun Bowoto, Founder
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 md:px-10 py-20 md:py-28 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <h2 className="font-serif text-3xl md:text-5xl text-navy leading-tight max-w-2xl">
            Work directly with our founder.
          </h2>
          <p className="mt-4 text-navy/70 max-w-xl">
            Every enquiry crosses her desk. Expect a considered response, not a form reply.
          </p>
        </div>
        <Link to="/contact" className="inline-flex items-center gap-2 bg-gold text-navy-deep px-8 py-4 text-[12px] uppercase tracking-[0.2em] font-medium hover:bg-gold-soft shrink-0">
          Begin the conversation <ArrowRight size={14} />
        </Link>
      </section>
    </SiteLayout>
  );
}