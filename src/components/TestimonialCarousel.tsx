import { Quote } from "lucide-react";

type Testimonial = { quote: string; name: string; location: string };

const testimonials: Testimonial[] = [
  {
    quote:
      "Felicitous's airport protocol service made the whole exit process seamless, it honestly felt like a lifesaver. I didn't have to worry about a thing.",
    name: "Sola Akano",
    location: "London",
  },
  {
    quote:
      "Felicitous made our Dubai family trip absolutely seamless. We'll never plan without them again!",
    name: "Chioma A.",
    location: "Lagos",
  },
  {
    quote:
      "From visa processing to hotel bookings, everything was handled perfectly. Highly recommended!",
    name: "Sandra O.",
    location: "Abuja",
  },
];

export function TestimonialCarousel() {
  return (
    <div className="mt-14 -mx-5 md:-mx-10">
      <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth px-5 md:px-10 pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {testimonials.map((t, idx) => (
          <figure
            key={idx}
            className="snap-center shrink-0 w-[85%] sm:w-[420px] md:w-[460px] bg-cream border border-border/70 p-8 md:p-10 text-center flex flex-col"
          >
            <Quote className="mx-auto text-gold/60" size={24} />
            <blockquote className="mt-5 font-serif italic text-lg md:text-xl text-navy leading-relaxed flex-1">
              &ldquo;{t.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-6 text-[11px] uppercase tracking-[0.25em] text-navy/60">
              {t.name} · {t.location}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}