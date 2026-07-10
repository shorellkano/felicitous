import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { OfferCard } from "@/components/OfferCard";
import { offers } from "@/data/offers";

export const Route = createFileRoute("/offers")({
  component: OffersPage,
  head: () => ({
    meta: [
      { title: "Current Offers — Felicitous Tours & Travels Ltd" },
      { name: "description", content: "Current travel packages and visa offers from Felicitous Tours & Travels — Dubai visas, Kigali & Nairobi getaways and more." },
      { property: "og:title", content: "Current Offers, Felicitous Tours & Travels" },
      { property: "og:description", content: "Hand-picked packages and visa deals, refreshed regularly." },
      { property: "og:url", content: "/offers" },
    ],
    links: [{ rel: "canonical", href: "/offers" }],
  }),
});

function OffersPage() {
  return (
    <SiteLayout>
      <section className="bg-navy text-cream pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <p className="text-[11px] uppercase tracking-[0.3em] text-gold">Current Offers</p>
          <h1 className="mt-5 font-serif text-4xl md:text-6xl lg:text-7xl leading-[1.05] max-w-4xl">
            Curated journeys,<br/>
            <span className="italic text-gold-soft">ready to book.</span>
          </h1>
          <p className="mt-6 text-cream/75 max-w-2xl text-lg leading-relaxed">
            A rotating selection of the packages and visa services we're offering right now.
            Enquire directly on WhatsApp — we'll take it from there.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 md:px-10 py-20 md:py-28">
        <div className="grid gap-8 md:gap-10 md:grid-cols-2">
          {offers.map((o) => (
            <OfferCard key={o.id} offer={o} />
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}