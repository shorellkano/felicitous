import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { Compass, Users, Briefcase, FileCheck, PlaneTakeoff, ConciergeBell, GraduationCap, ArrowRight, Check } from "lucide-react";
import svcLeisure from "@/assets/svc-leisure.jpg";
import svcFamily from "@/assets/svc-family.jpg";
import svcCorporate from "@/assets/svc-corporate.jpg";
import svcVisa from "@/assets/svc-visa.jpg";
import svcFlight from "@/assets/svc-flight.jpg";
import svcProtocol from "@/assets/svc-protocol.jpg";
import svcStudent from "@/assets/svc-student.jpg";

export const Route = createFileRoute("/services")({
  component: Services,
  head: () => ({
    meta: [
      { title: "Services — Felicitous Tours & Travels Ltd" },
      { name: "description", content: "Custom tours, family vacations, corporate retreats, visa processing and flight management from Felicitous Tours & Travels, Lagos." },
      { property: "og:title", content: "Services, Felicitous Tours & Travels" },
      { property: "og:description", content: "Five disciplines, one standard. Boutique travel management from Lagos." },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
});

type Service = {
  id: string; num: string; icon: typeof Compass; title: string; desc: string;
  includes: string[]; forWho: string;
  formValue: "Leisure Travel" | "Corporate Travel" | "Visa Processing" | "Group Travel";
  image: string;
};

const services: Service[] = [
  {
    id: "custom-leisure-tour-packages",
    num: "01",
    icon: Compass,
    title: "Custom & Leisure Tour Packages",
    desc: "Bespoke itineraries designed around your rhythm, the pace, the interests, the level of privacy. From weekend escapes to multi-country journeys, planned with the depth only a boutique advisory can offer.",
    includes: ["Destination research and route design", "Luxury and boutique accommodation", "Private guides, drivers and experiences", "24/7 in-trip concierge support"],
    forWho: "Discerning leisure travellers, honeymooners, milestone celebrations.",
    formValue: "Leisure Travel",
    image: svcLeisure,
  },
  {
    id: "family-vacation-planning",
    num: "02",
    icon: Users,
    title: "Family Vacation Planning",
    desc: "Multi-generational travel coordinated end to end. We handle the logistics that make travelling with children, grandparents and everyone in between feel effortless.",
    includes: ["Family-friendly accommodation vetting", "Connecting flights and ground transfers", "Age-appropriate activities and downtime", "Dietary, medical and access considerations"],
    forWho: "Families planning holidays across two or more generations.",
    formValue: "Leisure Travel",
    image: svcFamily,
  },
  {
    id: "corporate-travel-retreats",
    num: "03",
    icon: Briefcase,
    title: "Corporate Travel & Retreats",
    desc: "Executive travel and off-site retreats managed with discretion, precision and clear reporting. From single-executive trips to full-team retreats abroad.",
    includes: ["Executive itinerary management", "Group retreat design and delivery", "Preferred-supplier rates and accountability", "Consolidated invoicing and reporting"],
    forWho: "Executives, founders, HR and operations leads at growing companies.",
    formValue: "Corporate Travel",
    image: svcCorporate,
  },
  {
    id: "visa-processing-documentation",
    num: "04",
    icon: FileCheck,
    title: "Visa Processing & Documentation",
    desc: "The paperwork, appointments and follow-through, handled by specialists who do this every week. Reduce refusal risk and reclaim your time.",
    includes: ["Eligibility review and route recommendation", "Document preparation and translations", "Appointment booking and briefing", "Application tracking to decision"],
    forWho: "Individuals, families and corporate teams applying for tourist, business or study visas.",
    formValue: "Visa Processing",
    image: svcVisa,
  },
  {
    id: "flight-booking-itinerary-management",
    num: "05",
    icon: PlaneTakeoff,
    title: "Flight Booking & Itinerary Management",
    desc: "Complex routings, rebookings and irregular-operations support, with a real person on the other end when something changes at 2 AM.",
    includes: ["Multi-city and open-jaw itineraries", "Fare optimisation across cabin classes", "Seat, meal and status coordination", "Disruption management and rebooking"],
    forWho: "Frequent flyers, corporate travellers and anyone with a non-trivial itinerary.",
    formValue: "Group Travel",
    image: svcFlight,
  },
  {
    id: "airport-protocol-meet-and-greet",
    num: "06",
    icon: ConciergeBell,
    title: "Airport Protocol & Meet-and-Greet",
    desc: "A discreet, professional escort through the airport at either end of your journey. We remove the queues, the confusion and the small indignities of modern travel.",
    includes: ["Fast-track immigration assistance", "VIP arrival and departure escort", "Baggage handling and porter coordination", "Chauffeured transfer hand-off"],
    forWho: "Executives, VIPs, elderly travellers, families and anyone arriving into an unfamiliar airport.",
    formValue: "Corporate Travel",
    image: svcProtocol,
  },
  {
    id: "student-study-abroad-services",
    num: "07",
    icon: GraduationCap,
    title: "Student & Study Abroad Services",
    desc: "End-to-end support for students preparing to study internationally. We work alongside parents and students from shortlist to first day on campus.",
    includes: ["School and course placement guidance", "Admission process support", "Study visa preparation and filing", "Pre-departure orientation and logistics"],
    forWho: "Parents and students planning undergraduate, postgraduate or boarding-school study abroad.",
    formValue: "Visa Processing",
    image: svcStudent,
  },
];

function Services() {
  return (
    <SiteLayout>
      <section className="bg-navy text-cream pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <p className="text-[11px] uppercase tracking-[0.3em] text-gold">Services</p>
          <h1 className="mt-5 font-serif text-4xl md:text-6xl lg:text-7xl leading-[1.05] max-w-4xl">
            Five disciplines,<br/><span className="italic text-gold-soft">executed with care.</span>
          </h1>
          <p className="mt-6 text-cream/75 max-w-2xl text-lg leading-relaxed">
            Every engagement begins with a conversation. Below is where we deliver most value.
          </p>
          <nav className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-[12px] uppercase tracking-[0.18em] text-cream/70">
            {services.map((s) => (
              <a key={s.id} href={`#${s.id}`} className="hover:text-gold transition-colors border-b border-transparent hover:border-gold pb-1">
                {s.num} · {s.title.split(" ")[0]}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 md:px-10">
        {services.map((s, idx) => (
          <section
            key={s.id}
            id={s.id}
            className={`grid md:grid-cols-12 gap-10 md:gap-16 py-20 md:py-28 ${idx > 0 ? "border-t border-border/60" : ""} scroll-mt-24`}
          >
            <div className="md:col-span-5">
              <div className="text-[11px] tabular-nums text-gold tracking-[0.3em]">{s.num} / 07</div>
              <s.icon className="mt-6 text-navy" size={34} strokeWidth={1.3} />
              <h2 className="mt-6 font-serif text-3xl md:text-4xl text-navy leading-tight">{s.title}</h2>
              <p className="mt-5 text-navy/75 text-lg leading-relaxed">{s.desc}</p>
              <div className="mt-8 aspect-[4/3] w-full max-w-md overflow-hidden bg-cream-deep/40">
                <img src={s.image} alt="" loading="lazy" className="h-full w-full object-cover" />
              </div>
              <Link
                to="/contact"
                search={{ service: s.formValue }}
                className="mt-8 inline-flex items-center gap-2 text-navy border-b-2 border-gold pb-1 text-[12px] uppercase tracking-[0.2em] hover:text-gold"
              >
                Enquire about this service <ArrowRight size={13} />
              </Link>
            </div>
            <div className="md:col-span-6 md:col-start-7 space-y-8">
              <div>
                <h3 className="text-[11px] uppercase tracking-[0.28em] text-gold">What's included</h3>
                <ul className="mt-4 space-y-3">
                  {s.includes.map((i) => (
                    <li key={i} className="flex gap-3 text-navy/85">
                      <Check size={18} className="text-gold shrink-0 mt-0.5" />
                      <span>{i}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border-t border-border pt-6">
                <h3 className="text-[11px] uppercase tracking-[0.28em] text-gold">Who it's for</h3>
                <p className="mt-3 text-navy/75">{s.forWho}</p>
              </div>
            </div>
          </section>
        ))}
      </div>

      <section className="bg-navy text-cream">
        <div className="mx-auto max-w-7xl px-5 md:px-10 py-20 md:py-24 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <h2 className="font-serif text-3xl md:text-5xl max-w-2xl leading-tight">
            Ready when you are.
          </h2>
          <Link to="/contact" className="inline-flex items-center gap-2 bg-gold text-navy-deep px-8 py-4 text-[12px] uppercase tracking-[0.2em] font-medium hover:bg-gold-soft">
            Plan Your Journey <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}