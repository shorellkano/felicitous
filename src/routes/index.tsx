import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import heroImage from "@/assets/hero-destination.jpg";
import ceoTeaser from "@/assets/ceo-teaser.jpg.asset.json";
import { TestimonialCarousel } from "@/components/TestimonialCarousel";
import { OfferCard } from "@/components/OfferCard";
import { FlightSearchWidget } from "@/components/FlightSearchWidget";
import { offers } from "@/data/offers";
import {
  Compass, Users, Briefcase, FileCheck, PlaneTakeoff, ConciergeBell, GraduationCap, ArrowRight,
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: Index,
});

const pillars = [
  { icon: Compass, title: "Custom Tour Packages", copy: "Bespoke itineraries built around the way you actually travel." },
  { icon: Users, title: "Family Vacation Planning", copy: "Multi-generational trips coordinated end to end, without the stress." },
  { icon: Briefcase, title: "Corporate Travel & Retreats", copy: "Executive logistics and offsites managed with discretion and precision." },
  { icon: FileCheck, title: "Visa Processing", copy: "Documentation, appointments and follow-through, handled by specialists." },
  { icon: PlaneTakeoff, title: "Flight & Itinerary Management", copy: "Complex routings, rebookings and 24/7 travel support in one place." },
  { icon: ConciergeBell, title: "Airport Protocol & Meet-and-Greet", copy: "Fast-track immigration, VIP escort, and seamless arrivals and departures." },
  { icon: GraduationCap, title: "Student & Study Abroad Services", copy: "School placement, admission support, study visas and pre-departure guidance." },
];

function Index() {
  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative min-h-[92vh] flex items-end overflow-hidden">
        <img
          src={heroImage}
          alt="Aerial view of a premium island destination at golden hour"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/70 to-navy-deep/30" />
        <div className="relative mx-auto max-w-7xl px-5 md:px-10 pb-20 md:pb-28 pt-32">
          <p className="text-gold uppercase text-[11px] tracking-[0.3em] mb-6">Victoria Island, Lagos</p>
          <h1 className="font-serif text-cream text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05] max-w-4xl font-medium">
            Travel, considered.<br/>
            <span className="italic text-gold-soft">Journeys, delivered.</span>
          </h1>
          <p className="mt-6 text-cream/80 text-base md:text-lg max-w-xl leading-relaxed">
            Fifteen years of premium travel management for individuals, families and
            corporate clients across Nigeria and beyond.
          </p>
          <div className="mt-9 flex flex-col gap-4">
            <Link to="/contact" className="inline-flex items-center gap-2 bg-[#E63946] text-cream px-7 py-3.5 text-[12px] uppercase tracking-[0.2em] font-medium hover:bg-[#c92d3a] transition-colors w-fit">
              Plan Your Trip <ArrowRight size={15} />
            </Link>
            <Link to="/offers" className="inline-flex items-center gap-2 bg-gold text-navy-deep px-7 py-3.5 text-[12px] uppercase tracking-[0.2em] font-medium hover:bg-gold-soft transition-colors w-fit">
              View Offers <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* PILLARS */}
      <FlightSearchWidget />

      <section className="mx-auto max-w-7xl px-5 md:px-10 py-24 md:py-32">
        <div className="grid md:grid-cols-12 gap-10 mb-16">
          <div className="md:col-span-4">
            <p className="text-[11px] uppercase tracking-[0.28em] text-gold">What we do</p>
            <h2 className="mt-4 font-serif text-3xl md:text-4xl text-navy leading-tight">
              Five disciplines,<br/>one standard.
            </h2>
          </div>
          <p className="md:col-span-7 md:col-start-6 text-navy/70 leading-relaxed text-lg self-end">
            We work with a small number of clients at a time so every itinerary is planned
            with the attention it deserves. Choose the service that fits your journey.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
          {pillars.map((p, i) => (
            <Link
              key={p.title}
              to="/services"
              hash={p.title.toLowerCase().replace(/[^a-z]+/g, "-")}
              className="group bg-cream p-8 lg:p-10 flex flex-col justify-between min-h-[240px] hover:bg-cream-deep/50 transition-colors"
            >
              <div>
                <div className="text-[11px] text-navy/50 tabular-nums mb-6">0{i + 1}</div>
                <p.icon className="text-gold" size={28} strokeWidth={1.4} />
                <h3 className="mt-5 font-serif text-2xl text-navy leading-snug">{p.title}</h3>
                <p className="mt-3 text-sm text-navy/65 leading-relaxed">{p.copy}</p>
              </div>
              <span className="mt-6 text-[11px] uppercase tracking-[0.2em] text-navy/60 group-hover:text-gold transition-colors inline-flex items-center gap-1">
                Learn more <ArrowRight size={12} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="bg-navy text-cream py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-10 grid md:grid-cols-3 gap-12 md:gap-6">
          {[
            { n: "15+", l: "Years in the travel industry" },
            { n: "NG · INT'L", l: "Clients served across Nigeria and internationally" },
            { n: "Global", l: "Destinations planned and delivered" },
          ].map((s) => (
            <div key={s.l} className="border-t border-gold/40 pt-6">
              <div className="font-serif text-4xl md:text-5xl text-gold">{s.n}</div>
              <p className="mt-3 text-cream/80 text-sm max-w-[22ch]">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* LEADERSHIP TEASER */}
      <section className="mx-auto max-w-7xl px-5 md:px-10 py-24 md:py-32">
        <div className="grid md:grid-cols-12 gap-10 md:gap-16 items-center">
          <div className="md:col-span-5">
            <div className="aspect-square w-full overflow-hidden bg-cream-deep">
              <img
                src={ceoTeaser.url}
                alt="Oluwaseun Bowoto, Founder and CEO of Felicitous Tours & Travels"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
          <div className="md:col-span-7">
            <p className="text-[11px] uppercase tracking-[0.28em] text-gold">Leadership</p>
            <h2 className="mt-4 font-serif text-3xl md:text-5xl text-navy leading-tight">
              A founder who answers her own emails.
            </h2>
            <p className="mt-6 text-navy/75 text-lg leading-relaxed">
              Oluwaseun Bowoto built Felicitous to remove the friction from premium travel.
              Fifteen years of luxury and corporate itineraries, delivered personally.
            </p>
            <Link to="/leadership" className="mt-8 inline-flex items-center gap-2 text-navy border-b-2 border-gold pb-1 text-sm uppercase tracking-[0.2em] hover:text-gold transition-colors">
              Meet our founder <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS (empty slots) */}
      {/* CURRENT OFFERS PREVIEW */}
      <section className="mx-auto max-w-7xl px-5 md:px-10 py-24 md:py-32">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-gold">Current Offers</p>
            <h2 className="mt-4 font-serif text-3xl md:text-4xl text-navy leading-tight">
              Ready to book, right now.
            </h2>
          </div>
          <Link to="/offers" className="inline-flex items-center gap-2 text-navy border-b-2 border-gold pb-1 text-[12px] uppercase tracking-[0.2em] hover:text-gold self-start md:self-auto">
            See all offers <ArrowRight size={13} />
          </Link>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {offers.slice(0, 3).map((o) => (
            <OfferCard key={o.id} offer={o} />
          ))}
        </div>
      </section>

      <section className="bg-cream-deep/40 py-24 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-[11px] uppercase tracking-[0.28em] text-gold">In our clients' words</p>
            <h2 className="mt-4 font-serif text-3xl md:text-4xl text-navy leading-tight">
              Stories from the road.
            </h2>
          </div>
          <TestimonialCarousel />
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-navy text-cream">
        <div className="mx-auto max-w-7xl px-5 md:px-10 py-24 md:py-32 flex flex-col md:flex-row items-start md:items-end justify-between gap-10">
          <h2 className="font-serif text-4xl md:text-6xl leading-[1.05] max-w-2xl">
            Your journey<br/>begins with us.
          </h2>
          <Link to="/contact" className="inline-flex items-center gap-2 bg-gold text-navy-deep px-8 py-4 text-[12px] uppercase tracking-[0.2em] font-medium hover:bg-gold-soft transition-colors shrink-0">
            Start the conversation <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}
