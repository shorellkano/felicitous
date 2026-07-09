import { useEffect, useState } from "react";
import { Quote } from "lucide-react";

type Testimonial = { quote: string; name: string; location: string };

const testimonials: Testimonial[] = [
  {
    quote:
      "Our airport protocol service made the whole exit process seamless, it honestly felt like a lifesaver. I didn't have to worry about a thing.",
    name: "Sola Akano",
    location: "London",
  },
];

export function TestimonialCarousel() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (testimonials.length < 2) return;
    const id = setInterval(() => setI((v) => (v + 1) % testimonials.length), 6500);
    return () => clearInterval(id);
  }, []);
  const t = testimonials[i];
  return (
    <div className="mt-14 mx-auto max-w-3xl">
      <figure className="bg-cream border border-border/70 p-10 md:p-14 text-center">
        <Quote className="mx-auto text-gold/60" size={26} />
        <blockquote className="mt-6 font-serif italic text-xl md:text-2xl text-navy leading-relaxed">
          &ldquo;{t.quote}&rdquo;
        </blockquote>
        <figcaption className="mt-8 text-[11px] uppercase tracking-[0.25em] text-navy/60">
          {t.name} · {t.location}
        </figcaption>
      </figure>
      {testimonials.length > 1 && (
        <div className="mt-6 flex justify-center gap-2">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setI(idx)}
              aria-label={`Show testimonial ${idx + 1}`}
              className={`h-2 w-2 rounded-full transition-colors ${
                idx === i ? "bg-gold" : "bg-navy/20 hover:bg-navy/40"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}