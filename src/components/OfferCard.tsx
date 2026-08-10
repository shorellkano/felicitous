import { useEffect, useState } from "react";
import { Check, CalendarDays, MapPin, MessageCircle, Timer } from "lucide-react";
import { whatsappUrl, type Offer } from "@/data/offers";

function Countdown({ target }: { target: string }) {
  const [days, setDays] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => {
      const diff = new Date(target).getTime() - Date.now();
      setDays(Math.max(0, Math.ceil(diff / 86_400_000)));
    };
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, [target]);

  if (days === null) return null;

  return (
    <p className="mt-3 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-navy/70 bg-cream-deep/60 px-3 py-1.5 self-start">
      <Timer size={13} className="text-gold" />
      {days === 0 ? "Happening today" : `${days} day${days === 1 ? "" : "s"} to go`}
    </p>
  );
}

export function OfferCard({ offer }: { offer: Offer }) {
  return (
    <article className="group flex flex-col bg-cream border border-border/60 overflow-hidden h-full">
      {offer.image && (
        <div className="aspect-[16/10] w-full overflow-hidden bg-cream-deep/40">
          <img
            src={offer.image}
            alt={offer.imageAlt ?? ""}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </div>
      )}
      <div className="flex flex-col flex-1 p-7 md:p-9">
        <p className="text-[11px] uppercase tracking-[0.28em] text-gold">{offer.tagline}</p>
        <h3 className="mt-3 font-serif text-2xl md:text-3xl text-navy leading-tight">
          {offer.title}
        </h3>
        {offer.dateRange && (
          <p className="mt-3 inline-flex items-center gap-2 text-sm text-navy/70">
            <CalendarDays size={14} className="text-gold" />
            {offer.dateRange}
          </p>
        )}
        {offer.location && (
          <p className="mt-1.5 inline-flex items-center gap-2 text-sm text-navy/70">
            <MapPin size={14} className="text-gold" />
            {offer.location}
          </p>
        )}
        {offer.countdownTo && <Countdown target={offer.countdownTo} />}
        <div className="mt-5 border-t border-border/70 pt-5">
          {offer.priceTiers?.length ? (
            <div className="flex flex-wrap gap-x-8 gap-y-4">
              {offer.priceTiers.map((tier) => (
                <div key={tier.label}>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-navy/55">{tier.label}</p>
                  <div className="mt-1 font-serif text-2xl md:text-3xl text-navy">{tier.amount}</div>
                </div>
              ))}
            </div>
          ) : (
            <>
              <div className="font-serif text-3xl md:text-4xl text-navy">{offer.price}</div>
              {offer.priceNote && (
                <p className="mt-1 text-[13px] text-navy/60">{offer.priceNote}</p>
              )}
            </>
          )}
        </div>
        <ul className="mt-6 space-y-2.5">
          {offer.inclusions.map((item) => (
            <li key={item} className="flex gap-2.5 text-[14px] text-navy/80 leading-snug">
              <Check size={16} className="text-gold shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        {offer.terms && (
          <p className="mt-5 text-[11px] uppercase tracking-[0.18em] text-navy/50">
            {offer.terms}
          </p>
        )}
        {offer.urgency && (
          <p className="mt-3 text-[12px] text-[#E63946]">{offer.urgency}</p>
        )}
        <a
          href={whatsappUrl(offer.whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-7 inline-flex items-center justify-center gap-2 bg-[#E63946] text-cream px-6 py-3.5 text-[12px] uppercase tracking-[0.2em] font-medium hover:bg-[#c92d3a] transition-colors"
        >
          <MessageCircle size={15} /> {offer.ctaLabel ?? "Enquire on WhatsApp"}
        </a>
      </div>
    </article>
  );
}