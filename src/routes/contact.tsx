import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { useState } from "react";
import { z } from "zod";
import { Phone, Mail, Instagram, MapPin, CheckCircle2, MessageCircle, Send } from "lucide-react";

const serviceOptions = ["Leisure Travel", "Corporate Travel", "Visa Processing", "Group Travel"] as const;
type ServiceOption = (typeof serviceOptions)[number];

const searchSchema = z.object({
  service: z.enum(serviceOptions).optional(),
});

export const Route = createFileRoute("/contact")({
  component: Contact,
  validateSearch: (s) => searchSchema.parse(s),
  head: () => ({
    meta: [
      { title: "Contact — Felicitous Tours & Travels Ltd" },
      { name: "description", content: "Speak to Felicitous Tours & Travels in Victoria Island, Lagos. Enquire about leisure, corporate, group travel and visa processing." },
      { property: "og:title", content: "Contact Felicitous Tours & Travels" },
      { property: "og:description", content: "Start the conversation. Your journey begins with us." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
});

function Field({
  label, name, type = "text", placeholder, error,
}: {
  label: string; name: string; type?: string; placeholder?: string; error?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="text-[11px] uppercase tracking-[0.25em] text-navy/70 font-medium">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        maxLength={255}
        className="mt-2 w-full bg-cream-deep/30 border border-border px-4 py-3 text-navy placeholder:text-navy/35 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold"
      />
      {error && <p className="mt-2 text-xs text-red-accent">{error}</p>}
    </div>
  );
}

function ArrowIcon() {
  return (
    <span className="text-navy/40 group-hover:text-gold transition-colors" aria-hidden>
      →
    </span>
  );
}

function Contact() {
  const { service } = Route.useSearch();
  const [selected, setSelected] = useState<ServiceOption>(service ?? "Leisure Travel");
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const formSchema = z.object({
    name: z.string().trim().min(1, "Please share your name").max(100),
    email: z.string().trim().email("Enter a valid email").max(255),
    phone: z.string().trim().min(6, "Enter a valid phone number").max(30),
    message: z.string().trim().min(10, "Tell us a little about your journey").max(2000),
  });

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const parsed = formSchema.safeParse({
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      message: String(fd.get("message") ?? ""),
    });
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const iss of parsed.error.issues) errs[String(iss.path[0])] = iss.message;
      setErrors(errs);
      return;
    }
    setErrors({});
    try {
      const res = await fetch("https://formspree.io/f/meebwlpd", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: fd,
      });
      if (res.ok) {
        setSubmitted(true);
        form.reset();
      } else {
        setErrors({ form: "Submission failed. Please email us directly." });
      }
    } catch {
      setErrors({ form: "Network issue. Please email us directly." });
    }
  }

  return (
    <SiteLayout>
      <section className="bg-navy text-cream pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <p className="text-[11px] uppercase tracking-[0.3em] text-gold">Contact</p>
          <h1 className="mt-5 font-serif text-4xl md:text-6xl lg:text-7xl leading-[1.05] max-w-4xl">
            Start the conversation.
          </h1>
          <p className="mt-6 max-w-2xl text-cream/75 text-lg leading-relaxed">
            Tell us where you're going, when, and what matters most. We'll respond personally.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 md:px-10 pt-16 md:pt-20">
        <div className="grid gap-4 md:grid-cols-2">
          <a
            href="https://wa.me/2348037174729"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-4 border border-border bg-cream p-6 md:p-8 hover:border-gold transition-colors"
          >
            <div className="flex items-center gap-4">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366]/10 text-[#128C7E]">
                <MessageCircle size={22} />
              </span>
              <div>
                <div className="text-[11px] uppercase tracking-[0.25em] text-navy/60">Fastest reply</div>
                <div className="mt-1 font-serif text-xl md:text-2xl text-navy">Chat on WhatsApp</div>
              </div>
            </div>
            <ArrowIcon />
          </a>
          <a
            href="#enquiry-form"
            className="group flex items-center justify-between gap-4 border border-border bg-cream p-6 md:p-8 hover:border-gold transition-colors"
          >
            <div className="flex items-center gap-4">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-gold/15 text-navy">
                <Send size={20} />
              </span>
              <div>
                <div className="text-[11px] uppercase tracking-[0.25em] text-navy/60">Considered reply</div>
                <div className="mt-1 font-serif text-xl md:text-2xl text-navy">Send a Message</div>
              </div>
            </div>
            <ArrowIcon />
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 md:px-10 py-20 md:py-24 grid md:grid-cols-12 gap-12">
        <aside className="md:col-span-4 md:sticky md:top-28 self-start space-y-8">
          <div>
            <h2 className="text-[11px] uppercase tracking-[0.28em] text-gold">Reach us directly</h2>
            <ul className="mt-5 space-y-5 text-navy/85">
              <li className="flex gap-3">
                <Phone size={18} className="text-gold mt-1" />
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-navy/50">Phone</div>
                  <a href="tel:+2349026282704" className="hover:text-gold">+234 902 628 2704</a><br/>
                  <a href="tel:+2348037174729" className="hover:text-gold">+234 803 717 4729</a>
                </div>
              </li>
              <li className="flex gap-3">
                <Mail size={18} className="text-gold mt-1" />
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-navy/50">Email</div>
                  <a href="mailto:Info@travelwithfelicitous.com.ng" className="hover:text-gold break-all">Info@travelwithfelicitous.com.ng</a>
                </div>
              </li>
              <li className="flex gap-3">
                <Instagram size={18} className="text-gold mt-1" />
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-navy/50">Instagram</div>
                  <a href="https://instagram.com/felicitoustoursandtravelsltd" className="hover:text-gold">@felicitoustoursandtravelsltd</a>
                </div>
              </li>
              <li className="flex gap-3">
                <MapPin size={18} className="text-gold mt-1" />
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-navy/50">Office</div>
                  <p>House J9B, Close 1, Road 3,<br/>Victoria Garden City Estate,<br/>Lekki-Epe Expressway, Lagos</p>
                </div>
              </li>
            </ul>
          </div>
        </aside>

        <div className="md:col-span-8" id="enquiry-form">
          {submitted ? (
            <div className="border border-gold bg-cream p-10 md:p-14 text-center">
              <CheckCircle2 className="mx-auto text-gold" size={40} strokeWidth={1.4} />
              <h2 className="mt-5 font-serif text-3xl text-navy">Thank you.</h2>
              <p className="mt-3 text-navy/70 max-w-md mx-auto">
                Your message has reached us. Expect a personal reply from our team shortly.
              </p>
              <button onClick={() => setSubmitted(false)} className="mt-8 text-[12px] uppercase tracking-[0.2em] text-navy border-b-2 border-gold pb-1 hover:text-gold">
                Send another
              </button>
            </div>
          ) : (
            <form
              action="https://formspree.io/f/meebwlpd"
              method="POST"
              onSubmit={handleSubmit}
              className="bg-cream border border-border p-8 md:p-12 space-y-8"
              noValidate
            >
              <div>
                <label className="text-[11px] uppercase tracking-[0.25em] text-navy/70 font-medium">
                  I'm interested in
                </label>
                <div className="mt-3 flex flex-wrap gap-2">
                  {serviceOptions.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setSelected(opt)}
                      className={`px-4 py-2.5 text-[12px] uppercase tracking-[0.15em] border transition-colors ${
                        selected === opt
                          ? "bg-navy text-cream border-navy"
                          : "bg-cream text-navy/80 border-border hover:border-gold hover:text-navy"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                <input type="hidden" name="service_type" value={selected} />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <Field label="Full name" name="name" error={errors.name} />
                <Field label="Email" name="email" type="email" error={errors.email} />
                <Field label="Phone" name="phone" type="tel" error={errors.phone} />
                <Field label="Preferred contact" name="preferred_contact" placeholder="Email, phone, WhatsApp" />
              </div>

              <div>
                <label htmlFor="message" className="text-[11px] uppercase tracking-[0.25em] text-navy/70 font-medium">
                  Your journey
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  maxLength={2000}
                  placeholder="Destinations, dates, travellers, anything we should know."
                  className="mt-2 w-full bg-cream-deep/30 border border-border px-4 py-3 text-navy placeholder:text-navy/35 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold"
                />
                {errors.message && <p className="mt-2 text-xs text-red-accent">{errors.message}</p>}
              </div>

              {errors.form && <p className="text-sm text-red-accent">{errors.form}</p>}

              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2">
                <p className="text-xs text-navy/50 max-w-sm">
                  We reply to every enquiry personally, usually within one business day.
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center bg-gold text-navy-deep px-8 py-3.5 text-[12px] uppercase tracking-[0.2em] font-medium hover:bg-gold-soft"
                >
                  Send enquiry
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 md:px-10 pb-24">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-gold">Find us</p>
            <h2 className="mt-2 font-serif text-2xl md:text-3xl text-navy">Victoria Garden City, Lagos</h2>
          </div>
          <a
            href="https://www.google.com/maps/search/?api=1&query=House+J9B+Close+1+Road+3+Victoria+Garden+City+Estate+Lekki+Lagos"
            target="_blank" rel="noreferrer"
            className="text-[12px] uppercase tracking-[0.18em] text-navy border-b border-gold hover:text-gold pb-0.5"
          >
            Open in Maps
          </a>
        </div>
        <div className="overflow-hidden rounded-sm border border-border shadow-sm">
          <iframe
            title="Felicitous Tours & Travels office location"
            src="https://www.google.com/maps?q=Victoria+Garden+City+Estate+Lekki+Lagos&output=embed"
            width="100%"
            height="450"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block w-full grayscale-[15%] contrast-105"
          />
        </div>
      </section>

      <section className="bg-navy text-cream">
        <div className="mx-auto max-w-7xl px-5 md:px-10 py-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <h2 className="font-serif text-2xl md:text-3xl max-w-xl">Or read more about how we work.</h2>
          <div className="flex gap-3">
            <Link to="/services" className="text-[12px] uppercase tracking-[0.2em] border border-cream/40 text-cream px-6 py-3 hover:border-gold hover:text-gold">Services</Link>
            <Link to="/leadership" className="text-[12px] uppercase tracking-[0.2em] bg-gold text-navy-deep px-6 py-3 hover:bg-gold-soft">Leadership</Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}