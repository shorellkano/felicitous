import { useEffect } from "react";

export function FlightSearchWidget() {
  useEffect(() => {
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://tpembars.com/NTU1OTc4.js?t=555978";
    document.head.appendChild(script);
    return () => {
      script.remove();
    };
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-5 md:px-10 pt-16 md:pt-20">
      <div className="rounded-lg border border-border/70 bg-cream shadow-sm p-6 md:p-9">
        <p className="text-[11px] uppercase tracking-[0.28em] text-gold">Flight search</p>
        <h2 className="mt-3 font-serif text-2xl md:text-3xl text-navy leading-tight">
          Compare fares, then let us handle the rest.
        </h2>
        <div id="flight-search-widget" className="mt-6 min-h-[120px]" />
      </div>
    </section>
  );
}