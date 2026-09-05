import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Dumbbell,
  Users,
  UserRound,
  Star,
  MapPin,
  Phone,
  Clock,
  Instagram,
  Facebook,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import heroImage from "@/assets/hero-training.jpg";
import fitlinkLogo from "@/assets/fitlink-logo.png";
import galleryWeights from "@/assets/gallery-weights.jpg";
import galleryTrainer from "@/assets/gallery-trainer.jpg";
import galleryGroup from "@/assets/gallery-group.jpg";

const TITLE = "The FitLink Health & Fitness Centre | Gym in Ndola, Zambia";
const DESCRIPTION =
  "Train at The FitLink Health & Fitness Centre on Broadway, Ndola. Strength training, group fitness classes and personal training led by serious, motivating coaches.";

const WHATSAPP_NUMBER = "260977825601";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "The FitLink Health & Fitness Centre" },
      { property: "og:locale", content: "en_ZM" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HealthClub",
          name: "The FitLink Health & Fitness Centre",
          description: DESCRIPTION,
          url: "/",
          telephone: "+260977825601",
          address: {
            "@type": "PostalAddress",
            streetAddress: "2MJ2+J26, Broadway",
            addressLocality: "Ndola",
            addressCountry: "ZM",
          },
          openingHoursSpecification: [
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday",
              ],
              closes: "21:00",
            },
          ],
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "3.9",
            reviewCount: "25",
            bestRating: "5",
          },
          makesOffer: programs.map((p) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: p.title, description: p.body },
          })),
        }),
      },
    ],
  }),
  component: Index,
});


const programs = [
  {
    icon: Dumbbell,
    title: "Strength Training",
    body: "A properly equipped floor and coaching that teaches you to lift well — then load it, session after session.",
  },
  {
    icon: Users,
    title: "Group Fitness Classes",
    body: "Coached sessions with a set pace and shared energy. You show up, the room carries you the rest of the way.",
  },
  {
    icon: UserRound,
    title: "Personal Training",
    body: "One coach, your goals, a plan that adjusts as you get stronger. Attention on your form from first rep to last.",
  },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <FloatingWhatsApp />
      <main>
        <Hero />
        <About />
        <Programs />
        <Gallery />
        <WhyUs />
        <Testimonials />

        <Visit />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

function FloatingWhatsApp() {
  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi FitLink, I'd like to know more about training with you.")}`}
      target="_blank"
      rel="noreferrer"
      className="btn-red fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full px-5 py-4 text-sm sm:bottom-8 sm:right-8"
      aria-label="Chat with FitLink on WhatsApp"
    >
      <WhatsAppIcon className="h-5 w-5 shrink-0" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}

/* ---------------- Hero: full-bleed, bottom-left anchored ---------------- */
function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`font-[family-name:var(--font-display)] uppercase tracking-[0.04em] ${className}`}
    >
      <span className="text-red">Fit</span>
      <span className="text-muted-foreground">Link</span>
    </span>
  );
}

/* Official WhatsApp glyph (brand icon, not a generic chat bubble) */
function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.297-.497.1-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413" />
    </svg>
  );
}

function Hero() {
  return (
    <section className="relative isolate flex min-h-[96vh] items-end overflow-hidden">
      <a
        href="#contact"
        aria-label="The FitLink Health & Fitness Centre — home"
        className="absolute right-6 top-6 z-10 sm:right-10 sm:top-8"
      >
        <img
          src={fitlinkLogo}
          alt="The FitLink logo — THE FIT LINK flanked by two athlete silhouettes"
          width={1536}
          height={512}
          className="h-12 w-auto sm:h-16"
        />
      </a>
      <img
        src={heroImage}
        alt="Athlete lifting a barbell at an open-air gym at sunset"
        width={1920}
        height={1088}
        className="absolute inset-0 -z-10 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-tr from-background via-background/85 to-background/20" />
      <div className="mx-auto grid w-full max-w-[92rem] grid-cols-1 gap-10 px-6 pb-24 pt-36 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p className="section-label mb-6">Ndola · Zambia</p>
          <h1 className="text-[clamp(3rem,11vw,9rem)]">
            Train
            <br />
            <span className="text-red">Like It Counts</span>
          </h1>
        </div>
        <div className="lg:col-span-4 lg:pb-4">
          <p className="max-w-md border-l-2 border-primary pl-5 text-lg leading-relaxed text-muted-foreground sm:text-xl">
            The FitLink Health &amp; Fitness Centre. Show up. Push harder. Leave stronger than you
            walked in.
          </p>
          <a
            href="#contact"
            className="btn-red mt-8 inline-flex items-center gap-3 px-8 py-4 text-base"
          >
            Start Training
            <ArrowRight className="h-5 w-5" strokeWidth={2} />
          </a>
        </div>
      </div>
    </section>
  );
}

/* -------- About: light grey slab, offset image bleeding upward -------- */
function About() {
  return (
    <section className="relative bg-surface text-surface-foreground">
      <div className="mx-auto max-w-[92rem] px-6 pb-24 pt-20 sm:pb-32 sm:pt-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7 lg:col-start-1">
            <p className="section-label">The Gym</p>
            <h2 className="mt-5 max-w-2xl text-[clamp(2.25rem,6vw,4.5rem)]">
              A local gym that takes you seriously
            </h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:pt-6">
            <p className="text-lg leading-relaxed text-surface-muted">
              FitLink is a trusted training destination on Broadway in Ndola. The floor is built
              around coaching, not machines you never learn to use — our trainers know members by
              name and keep the standard high.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-surface-muted">
              Much of the training happens in fresh, open air, which makes the space feel less like
              a crowded box and more like somewhere you want to spend an hour.
            </p>
          </div>
        </div>

        {/* rating block, offset right, overlapping into next section */}
        <div className="relative mt-16 grid gap-8 lg:mt-24 lg:grid-cols-12 lg:items-end">
          <figure className="img-reveal group overflow-hidden rounded-[1.5rem] lg:col-span-7 lg:-mb-32 lg:translate-y-16">
            <img
              src={galleryTrainer}
              alt="A FitLink trainer coaching a member through a kettlebell squat"
              width={1200}
              height={900}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </figure>
          <div className="bg-background p-10 text-foreground lg:col-span-4 lg:col-start-9">
            <div className="flex items-center gap-1 text-primary" aria-hidden="true">
              {[0, 1, 2, 3].map((i) => (
                <Star key={i} className="h-6 w-6 fill-current" strokeWidth={1.5} />
              ))}
              <Star className="h-6 w-6" strokeWidth={1.5} />
            </div>
            <p className="mt-6 font-[family-name:var(--font-display)] text-7xl leading-none">3.9</p>
            <p className="mt-3 text-sm uppercase tracking-[0.2em] text-muted-foreground">
              Rated by 25 members
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------ Programs: dark, wide, asymmetric numbered rows ------------ */
function Programs() {
  return (
    <section className="border-t border-border bg-background pb-28 pt-32 lg:pt-48">
      <div className="mx-auto max-w-[92rem] px-6">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="section-label">What We Offer</p>
            <h2 className="mt-5 text-[clamp(2.25rem,6vw,4.5rem)]">Training that means it</h2>
          </div>
          <p className="max-w-md text-lg text-muted-foreground lg:col-span-4 lg:col-start-9">
            Three serious ways to train — all coached, all scaled to exactly where you are right
            now.
          </p>
        </div>

        <div className="mt-16 border-t border-border">
          {programs.map(({ icon: Icon, title, body }, i) => (
            <div
              key={title}
              className="group grid gap-6 border-b border-border py-10 md:grid-cols-12 md:items-center md:gap-10 md:py-14"
            >
              <div className="flex items-center gap-5 md:col-span-5">
                <span className="font-[family-name:var(--font-display)] text-3xl text-primary">
                  0{i + 1}
                </span>
                <h3 className="text-[clamp(1.75rem,4vw,2.75rem)]">{title}</h3>
              </div>
              <p className="text-base leading-relaxed text-muted-foreground md:col-span-5 md:col-start-7">
                {body}
              </p>
              <div className="md:col-span-1 md:col-start-12 md:justify-self-end">
                <Icon
                  className="h-10 w-10 text-muted-foreground transition-colors group-hover:text-primary"
                  strokeWidth={1.25}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------- Gallery: uneven grid, one tall image breaking the row --------- */
function Gallery() {
  return (
    <section className="bg-background pb-32">
      <div className="mx-auto max-w-[92rem] px-6">
        <div className="max-w-xl">
          <p className="section-label">Inside FitLink</p>
          <h2 className="mt-5 text-[clamp(2rem,5vw,3.75rem)]">The floor, the work</h2>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-12">
          <figure className="img-reveal group overflow-hidden rounded-[1.5rem] sm:col-span-7">
            <img
              src={galleryWeights}
              alt="Weights and benches under the open-air training canopy at FitLink"
              width={1200}
              height={900}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </figure>
          <figure className="img-reveal group overflow-hidden rounded-[1.5rem] sm:col-span-5 sm:mt-14">

            <img
              src={galleryGroup}
              alt="A group session training together outdoors at FitLink"
              width={1200}
              height={900}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}

/* --------------- Why us: light grey band, narrow measure --------------- */
function WhyUs() {
  const items = [
    {
      title: "Trainers who stay with you",
      body: "Members consistently point to how helpful and approachable the coaching is — form corrected, questions answered, nobody left guessing.",
    },
    {
      title: "Workouts that demand something",
      body: "Routines here are built to challenge you and move you past the limit you set for yourself when you walked in.",
    },
    {
      title: "Open-air atmosphere",
      body: "Training outdoors keeps the space bright and welcoming, whether it's your first week or your fifth year.",
    },
  ];

  return (
    <section className="bg-surface py-24 text-surface-foreground sm:py-32">
      <div className="mx-auto max-w-[92rem] px-6">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="section-label">Why FitLink</p>
            <h2 className="mt-5 text-[clamp(2rem,5vw,3.75rem)]">
              The reason people
              <br />
              keep coming back
            </h2>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <div className="divide-y divide-surface-border border-y border-surface-border">
              {items.map(({ title, body }) => (
                <div key={title} className="py-8">
                  <h3 className="text-2xl">{title}</h3>
                  <p className="mt-3 max-w-2xl leading-relaxed text-surface-muted">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------ Testimonials: manual carousel ------------------ */
const testimonials = [
  {
    quote:
      "The trainers actually watch how you move. My squat changed in two weeks because someone kept correcting it.",
    name: "Member",
    detail: "Strength training",
  },
  {
    quote:
      "Classes are hard in the best way. There's a pace to keep up with and the room pushes you to hold it.",
    name: "Member",
    detail: "Group fitness",
  },
  {
    quote:
      "Training in the open air makes a difference. It never feels cramped, even when the floor is busy.",
    name: "Member",
    detail: "Open-air floor",
  },
  {
    quote:
      "My personal trainer adjusts the plan as I get stronger, so nothing ever feels like it's standing still.",
    name: "Member",
    detail: "Personal training",
  },
];

function Testimonials() {
  const [index, setIndex] = useState(0);
  const count = testimonials.length;
  const go = (dir: number) => setIndex((i) => (i + dir + count) % count);

  return (
    <section
      id="testimonials"
      aria-label="Member testimonials"
      className="scroll-mt-8 border-t border-border bg-background py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[92rem] px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="section-label">Member Voices</p>
            <h2 className="mt-5 text-[clamp(2rem,5vw,3.75rem)]">What the floor says</h2>
          </div>
          <div className="flex gap-3 lg:col-span-4 lg:col-start-9 lg:justify-end">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous testimonial"
              className="rounded-full border border-border p-3 transition-colors hover:border-primary hover:text-primary"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next testimonial"
              className="rounded-full border border-border p-3 transition-colors hover:border-primary hover:text-primary"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.75} />
            </button>
          </div>
        </div>

        <div className="mt-12 overflow-hidden rounded-[1.5rem] border border-border bg-card">
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {testimonials.map((t) => (
              <blockquote key={t.quote} className="w-full shrink-0 p-10 sm:p-16">
                <div className="flex items-center gap-1 text-primary" aria-hidden="true">
                  {[0, 1, 2, 3].map((i) => (
                    <Star key={i} className="h-5 w-5 fill-current" strokeWidth={1.5} />
                  ))}
                  <Star className="h-5 w-5" strokeWidth={1.5} />
                </div>
                <p className="mt-8 max-w-3xl text-[clamp(1.25rem,2.6vw,2rem)] leading-snug">
                  “{t.quote}”
                </p>
                <footer className="mt-8 text-sm uppercase tracking-[0.2em] text-muted-foreground">
                  {t.name} · {t.detail}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>

        <div className="mt-6 flex gap-2">
          {testimonials.map((t, i) => (
            <button
              key={t.quote}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Go to testimonial ${i + 1}`}
              aria-current={i === index}
              className={`h-1.5 w-10 transition-colors ${i === index ? "bg-primary" : "bg-border"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}



/* -------------------- Visit: dark, three offset cards -------------------- */
function Visit() {
  return (
    <section id="visit" className="scroll-mt-8 bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-[92rem] px-6">
        <div className="max-w-xl">
          <p className="section-label">Plan Your Visit</p>
          <h2 className="mt-5 text-[clamp(2rem,5vw,3.75rem)]">Walk in when you're ready</h2>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          <div className="border-l-2 border-primary bg-card p-8 md:mt-10">
            <Clock className="h-8 w-8 text-primary" strokeWidth={1.5} />
            <h3 className="mt-5 text-xl">Hours</h3>
            <p className="mt-2 text-muted-foreground">Open daily · Closes 9 pm</p>
          </div>
          <div className="border-l-2 border-primary bg-card p-8">
            <MapPin className="h-8 w-8 text-primary" strokeWidth={1.5} />
            <h3 className="mt-5 text-xl">Location</h3>
            <p className="mt-2 text-muted-foreground">
              2MJ2+J26, Broadway
              <br />
              Ndola, Zambia
            </p>
          </div>
          <div className="border-l-2 border-primary bg-card p-8 md:mt-10">
            <Phone className="h-8 w-8 text-primary" strokeWidth={1.5} />
            <h3 className="mt-5 text-xl">Phone</h3>
            <a
              href="tel:+260977825601"
              className="mt-2 inline-block text-muted-foreground transition-colors hover:text-primary"
            >
              097 7825601
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Contact: split, form sends via WhatsApp ---------------- */
function Contact() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi FitLink,%0A%0AName: ${name}%0APhone: ${phone}%0A%0A${message}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank", "noopener");
  };

  const field =
    "w-full border border-border bg-background px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary";

  return (
    <section id="contact" className="scroll-mt-8 border-t border-border bg-card py-24 sm:py-32">
      <div className="mx-auto grid max-w-[92rem] gap-14 px-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="section-label">Get In Touch</p>
          <h2 className="mt-5 text-[clamp(2rem,5vw,3.75rem)]">
            Ready when
            <br />
            you are
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
            Send us a message and we'll come back to you with everything you need to know — rates,
            class times and how to get started.
          </p>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noreferrer"
            className="btn-red mt-8 inline-flex items-center gap-3 px-8 py-4 text-base"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Chat On WhatsApp
          </a>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 lg:col-span-6 lg:col-start-7">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-2 block text-sm text-muted-foreground">
                Name
              </label>
              <input
                id="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className={field}
              />
            </div>
            <div>
              <label htmlFor="phone" className="mb-2 block text-sm text-muted-foreground">
                Phone
              </label>
              <input
                id="phone"
                required
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="097 000 0000"
                className={field}
              />
            </div>
          </div>
          <div>
            <label htmlFor="message" className="mb-2 block text-sm text-muted-foreground">
              Message
            </label>
            <textarea
              id="message"
              required
              rows={6}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="What would you like to know?"
              className={field}
            />
          </div>
          <button type="submit" className="btn-red w-full px-8 py-4 text-base sm:w-auto">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto grid max-w-[92rem] gap-12 px-6 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="font-[family-name:var(--font-display)] text-3xl uppercase">
            The <Logo />
          </p>
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">
            Health &amp; Fitness Centre — strength, classes and coaching in Ndola.
          </p>
        </div>
        <div className="md:col-span-4">
          <h2 className="text-sm tracking-[0.2em] text-muted-foreground">Contact</h2>
          <address className="mt-4 space-y-2 text-sm not-italic text-foreground">
            <p>2MJ2+J26, Broadway, Ndola, Zambia</p>
            <p>
              <a href="tel:+260977825601" className="transition-colors hover:text-primary">
                097 7825601
              </a>
            </p>
            <p>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-primary"
              >
                <WhatsAppIcon className="h-4 w-4" />
                WhatsApp us
              </a>
            </p>
            <p className="text-muted-foreground">Open daily · Closes 9 pm</p>
          </address>
        </div>
        <div className="md:col-span-3">
          <h2 className="text-sm tracking-[0.2em] text-muted-foreground">Follow</h2>
          <div className="mt-4 flex gap-3">
            <a
              href="#"
              aria-label="FitLink on Facebook"
              className="border border-border p-3 transition-colors hover:border-primary hover:text-primary"
            >
              <Facebook className="h-5 w-5" strokeWidth={1.5} />
            </a>
            <a
              href="#"
              aria-label="FitLink on Instagram"
              className="border border-border p-3 transition-colors hover:border-primary hover:text-primary"
            >
              <Instagram className="h-5 w-5" strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-border px-6 py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} The FitLink Health &amp; Fitness Centre. All rights reserved.
      </div>
    </footer>
  );
}
