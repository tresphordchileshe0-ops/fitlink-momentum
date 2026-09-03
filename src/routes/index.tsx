import { createFileRoute } from "@tanstack/react-router";
import {
  Dumbbell,
  Timer,
  HeartPulse,
  Users,
  Star,
  MapPin,
  Phone,
  Clock,
  Instagram,
  Facebook,
  ArrowRight,
} from "lucide-react";

import heroImage from "@/assets/hero-training.jpg";
import galleryWeights from "@/assets/gallery-weights.jpg";
import galleryTrainer from "@/assets/gallery-trainer.jpg";
import galleryGroup from "@/assets/gallery-group.jpg";

const TITLE = "The FitLink Health & Fitness Centre | Gym in Ndola, Zambia";
const DESCRIPTION =
  "Train at The FitLink Health & Fitness Centre on Broadway, Ndola. Strength, cardio and group sessions led by friendly, motivating trainers in an open-air setting.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const programs = [
  {
    icon: Dumbbell,
    title: "Strength Training",
    body: "Free weights, barbell work and guided progression to build real, lasting strength.",
  },
  {
    icon: Timer,
    title: "Cardio & HIIT",
    body: "Timed circuits and interval work that push your conditioning session after session.",
  },
  {
    icon: HeartPulse,
    title: "General Fitness",
    body: "Balanced routines for everyday health, mobility and steady, sustainable progress.",
  },
  {
    icon: Users,
    title: "Group Sessions",
    body: "Train alongside others with a coach setting the pace and keeping the energy high.",
  },
];

const gallery = [
  { src: galleryWeights, alt: "Weights and benches under the open-air training canopy at FitLink" },
  { src: galleryTrainer, alt: "A FitLink trainer coaching a member through a kettlebell squat" },
  { src: galleryGroup, alt: "A group session training together outdoors at FitLink" },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <main>
        {/* Hero */}
        <section className="relative isolate flex min-h-[92vh] items-end overflow-hidden">
          <img
            src={heroImage}
            alt="Athlete lifting a barbell at an open-air gym at sunset"
            width={1920}
            height={1088}
            className="absolute inset-0 -z-10 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-background via-background/80 to-background/30" />
          <div className="mx-auto w-full max-w-6xl px-6 pb-20 pt-32 sm:pb-28">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.35em] text-accent">
              Ndola · Zambia
            </p>
            <h1 className="max-w-4xl text-[clamp(2.75rem,9vw,7rem)]">
              The FitLink
              <br />
              <span className="text-gradient-ember">Health &amp; Fitness Centre</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground sm:text-xl">
              Show up. Push harder. Leave stronger than you walked in.
            </p>
            <a
              href="#visit"
              className="btn-ember mt-10 inline-flex items-center gap-3 rounded-sm px-8 py-4 text-base"
            >
              Start Training Today
              <ArrowRight className="h-5 w-5" strokeWidth={2} />
            </a>
          </div>
        </section>

        {/* About */}
        <section className="border-t border-border bg-background py-24">
          <div className="mx-auto grid max-w-6xl gap-14 px-6 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <div className="rule-ember">
              <h2 className="text-[clamp(2rem,5vw,3.5rem)]">A local gym that takes you seriously</h2>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                FitLink is a trusted training destination on Broadway in Ndola. The floor is built
                around coaching, not machines you never learn to use — our trainers know members by
                name and keep the standard high, session after session.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                Much of the training happens in fresh, open air, which makes the space feel less
                like a crowded box and more like somewhere you actually want to spend an hour.
              </p>
            </div>
            <div className="border border-border bg-card p-10">
              <div className="flex items-center gap-1 text-accent" aria-hidden="true">
                {[0, 1, 2, 3].map((i) => (
                  <Star key={i} className="h-6 w-6 fill-current" strokeWidth={1.5} />
                ))}
                <Star className="h-6 w-6" strokeWidth={1.5} />
              </div>
              <p className="mt-6 font-[family-name:var(--font-display)] text-6xl leading-none">
                3.9
              </p>
              <p className="mt-3 text-sm uppercase tracking-[0.2em] text-muted-foreground">
                Rated by 25 members
              </p>
            </div>
          </div>
        </section>

        {/* Programs */}
        <section className="border-t border-border bg-card/40 py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="rule-ember max-w-2xl">
              <h2 className="text-[clamp(2rem,5vw,3.5rem)]">Training focus</h2>
              <p className="mt-5 text-lg text-muted-foreground">
                Four ways to train, all coached, all scaled to where you are right now.
              </p>
            </div>
            <div className="mt-14 grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
              {programs.map(({ icon: Icon, title, body }) => (
                <div key={title} className="bg-background p-8">
                  <Icon className="h-9 w-9 text-primary" strokeWidth={1.5} />
                  <h3 className="mt-6 text-2xl">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section className="border-t border-border py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="rule-ember max-w-2xl">
              <h2 className="text-[clamp(2rem,5vw,3.5rem)]">Inside FitLink</h2>
              <p className="mt-5 text-lg text-muted-foreground">
                The floor, the coaching and the open-air space where the work gets done.
              </p>
            </div>
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {gallery.map(({ src, alt }) => (
                <figure key={alt} className="overflow-hidden border border-border bg-card">
                  <img
                    src={src}
                    alt={alt}
                    width={1200}
                    height={900}
                    loading="lazy"
                    className="h-auto w-full"
                  />
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Why train with us */}
        <section className="border-t border-border bg-card/40 py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="rule-ember max-w-2xl">
              <h2 className="text-[clamp(2rem,5vw,3.5rem)]">Why train with us</h2>
            </div>
            <div className="mt-14 grid gap-10 md:grid-cols-3">
              <div className="border-l-2 border-primary pl-6">
                <h3 className="text-2xl">Trainers who stay with you</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  Members consistently point to how helpful and approachable the coaching is — form
                  corrected, questions answered, nobody left guessing.
                </p>
              </div>
              <div className="border-l-2 border-primary pl-6">
                <h3 className="text-2xl">Workouts that demand something</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  Routines here are built to challenge you and move you past the limit you set for
                  yourself when you walked in.
                </p>
              </div>
              <div className="border-l-2 border-primary pl-6">
                <h3 className="text-2xl">Open-air atmosphere</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  Training outdoors keeps the space bright and welcoming, whether it's your first
                  week or your fifth year.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Visitor info */}
        <section id="visit" className="border-t border-border py-24 scroll-mt-8">
          <div className="mx-auto max-w-6xl px-6">
            <div className="rule-ember max-w-2xl">
              <h2 className="text-[clamp(2rem,5vw,3.5rem)]">Plan your visit</h2>
              <p className="mt-5 text-lg text-muted-foreground">
                Walk in, look around, and start when you're ready.
              </p>
            </div>
            <div className="mt-14 grid gap-px overflow-hidden border border-border bg-border md:grid-cols-3">
              <div className="bg-background p-8">
                <Clock className="h-8 w-8 text-primary" strokeWidth={1.5} />
                <h3 className="mt-5 text-xl">Hours</h3>
                <p className="mt-2 text-muted-foreground">Open daily · Closes 9 pm</p>
              </div>
              <div className="bg-background p-8">
                <MapPin className="h-8 w-8 text-primary" strokeWidth={1.5} />
                <h3 className="mt-5 text-xl">Location</h3>
                <p className="mt-2 text-muted-foreground">
                  2MJ2+J26, Broadway
                  <br />
                  Ndola, Zambia
                </p>
              </div>
              <div className="bg-background p-8">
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
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-3">
          <div>
            <p className="font-[family-name:var(--font-display)] text-2xl uppercase">
              The FitLink
            </p>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
              Health &amp; Fitness Centre — coaching, strength and conditioning in Ndola.
            </p>
          </div>
          <div>
            <h2 className="text-sm tracking-[0.2em] text-muted-foreground">Contact</h2>
            <address className="mt-4 space-y-2 text-sm not-italic text-foreground">
              <p>2MJ2+J26, Broadway, Ndola, Zambia</p>
              <p>
                <a href="tel:+260977825601" className="transition-colors hover:text-primary">
                  097 7825601
                </a>
              </p>
              <p className="text-muted-foreground">Open daily · Closes 9 pm</p>
            </address>
          </div>
          <div>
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
    </div>
  );
}
