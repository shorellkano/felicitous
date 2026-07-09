import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import ceoThumb from "@/assets/ceo-thumb.jpg.asset.json";
import lagosImage from "@/assets/about-lagos.jpg";
import { Award, ShieldCheck, Sparkles, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/about")({
  component: About,
  head: () => ({
    meta: [
      { title: "About — Felicitous Tours & Travels Ltd" },
      { name: "description", content: "A Lagos-based travel management company redefining how individuals, families and organizations explore the world." },
      { property: "og:title", content: "About Felicitous Tours & Travels" },
      { property: "og:description", content: "Boutique travel management from Victoria Island, Lagos." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
});

function Section({ eyebrow, title, children }: { eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <div className="grid md:grid-cols-12 gap-8 md:gap-16 py-14 md:py-20 border-t border-border/60">
      <div className="md:col-span-4">
        <p className="text-[11px] uppercase tracking-[0.28em] text-gold">{eyebrow}</p>
        <h2 className="mt-3 font-serif text-3xl md:text-4xl text-navy leading-tight">{title}</h2>
      </div>
      <div className="md:col-span-7 md:col-start-6 text-navy/80 text-lg leading-relaxed space-y-5">
        {children}
      </div>
    </div>
  );
}

function About() {
  return (
    <SiteLayout>
      <section className="bg-navy text-cream">
        <div className="mx-auto max-w-7xl px-5 md:px-10 pt-32 pb-24 md:pt-40 md:pb-32">
          <p className="text-[11px] uppercase tracking-[0.3em] text-gold">About Felicitous</p>
          <h1 className="mt-5 font-serif text-4xl md:text-6xl lg:text-7xl leading-[1.05] max-w-4xl">
            Travel is more than movement. It is transformation.
          </h1>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <Section eyebrow="01" title="Our Story">
          <p>
            At Felicitous Tours & Travels Ltd, we believe travel is more than just movement,
            it's a transformative experience. Founded with a deep passion for creating
            seamless, memorable journeys, we are a Lagos-based travel management company
            committed to redefining the way individuals, families, and organizations explore
            the world.
          </p>
        </Section>

        <Section eyebrow="02" title="What We Do">
          <p>
            From the heart of Victoria Island, Lagos, we provide world-class travel solutions
            that cater to the diverse needs of both local and international clients. Our
            services span customized tour packages, family vacation planning, corporate
            retreats, visa processing, and flight bookings, all executed with precision,
            professionalism, and an unwavering commitment to customer satisfaction.
          </p>
          <div className="mt-4 aspect-[16/9] w-full overflow-hidden bg-cream-deep/40">
            <img
              src={lagosImage}
              alt="Victoria Island, Lagos skyline at dusk"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </Section>

        <Section eyebrow="03" title="Our Team">
          <p>
            Our team comprises seasoned travel consultants, logistics experts, and customer
            service professionals who bring decades of industry experience to every client
            engagement. Whether you're planning a dream holiday, a business trip, or a group
            adventure, Felicitous Tours & Travels delivers tailored itineraries and end-to-end
            travel support to make every journey stress-free and rewarding.
          </p>
        </Section>

        <div className="py-14 md:py-20 border-t border-border/60">
          <p className="text-[11px] uppercase tracking-[0.28em] text-gold">04 · Our Values</p>
          <h2 className="mt-3 font-serif text-3xl md:text-4xl text-navy">The three we hold to.</h2>
          <div className="mt-12 grid md:grid-cols-3 gap-8">
            {[
              { icon: Award, t: "Excellence", d: "In service delivery, without exception." },
              { icon: ShieldCheck, t: "Integrity", d: "In every transaction and every conversation." },
              { icon: Sparkles, t: "Personalization", d: "Every client experience, considered individually." },
            ].map((v) => (
              <div key={v.t} className="border-t-2 border-gold pt-6">
                <v.icon className="text-navy" size={26} strokeWidth={1.4} />
                <h3 className="mt-5 font-serif text-2xl text-navy">{v.t}</h3>
                <p className="mt-2 text-navy/70">{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <section className="bg-cream-deep/50 py-24">
        <div className="mx-auto max-w-5xl px-5 md:px-10 grid md:grid-cols-5 gap-10 items-center">
          <div className="md:col-span-2">
            <div className="aspect-square w-40 md:w-56 mx-auto overflow-hidden rounded-full bg-cream">
              <img src={ceoThumb.url} alt="Oluwaseun Bowoto" className="h-full w-full object-cover object-center" />
            </div>
          </div>
          <div className="md:col-span-3 text-center md:text-left">
            <blockquote className="font-serif text-2xl md:text-3xl text-navy leading-snug italic">
              &ldquo;Your journey begins with us, and we make it Felicitous.&rdquo;
            </blockquote>
            <p className="mt-4 text-sm text-navy/60">
              Oluwaseun Bowoto, Founder & CEO ·{" "}
              <Link to="/leadership" className="text-gold underline underline-offset-4 hover:text-navy">Meet the founder</Link>
            </p>
          </div>
        </div>
      </section>

      <section className="bg-navy text-cream">
        <div className="mx-auto max-w-7xl px-5 md:px-10 py-20 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <h2 className="font-serif text-3xl md:text-4xl max-w-xl">Plan a journey with us.</h2>
          <Link to="/contact" className="inline-flex items-center gap-2 bg-gold text-navy-deep px-7 py-3.5 text-[12px] uppercase tracking-[0.2em] font-medium hover:bg-gold-soft">
            Start now <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}