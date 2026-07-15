import { createFileRoute } from "@tanstack/react-router";
import {
  Phone,
  MapPin,
  Calendar,
  Heart,
  Brain,
  Users,
  Sparkles,
  ShieldCheck,
  Clock,
  ArrowRight,
  Quote,
  GraduationCap,
  Leaf,
  Sun,
} from "lucide-react";
import logo from "@/assets/mind-clinic-logo.jpeg";
import heroImg from "@/assets/hero-therapy.jpeg";
import drImg from "@/assets/dr-razack.jpeg";

export const Route = createFileRoute("/")({
  component: Landing,
});

const PHONE = "+91 88079 14268";
const PHONE_TEL = "+918807914268";
const ADDRESS =
  "Satya Kamalam flats, 2nd floor, No. 43, Bunder Garden 1st Street, Perambur, Chennai 600011";
const GMAPS_EMBED =
  "https://www.google.com/maps?q=Satya+Kamalam+flats+No+43+Bunder+Garden+1st+Street+Perambur+Chennai+600011&output=embed";
const GMAPS_DIR =
  "https://www.google.com/maps/dir/?api=1&destination=Satya+Kamalam+flats+No+43+Bunder+Garden+1st+Street+Perambur+Chennai+600011";

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Nav />
      <Hero />
      <TrustStrip />
      <Services />
      <About />
      <Approach />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </div>
  );
}

/* ---------------- NAV ---------------- */
function Nav() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/70 border-b border-border/60">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 h-18 py-3 flex items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-3 min-w-0">
          <img
            src={logo}
            alt="Mind Clinic logo"
            width={44}
            height={44}
            className="h-11 w-11 shrink-0"
          />
          <div className="min-w-0 leading-tight">
            <div className="font-display text-xl font-semibold tracking-tight truncate">
              Mind Clinic
            </div>
            <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              Counselling · Chennai
            </div>
          </div>
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <a href="#services" className="hover:text-foreground transition-colors">
            Services
          </a>
          <a href="#about" className="hover:text-foreground transition-colors">
            About
          </a>
          <a href="#approach" className="hover:text-foreground transition-colors">
            Approach
          </a>
          <a href="#faq" className="hover:text-foreground transition-colors">
            FAQ
          </a>
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={`tel:${PHONE_TEL}`}
            className="hidden sm:inline-flex items-center gap-2 text-sm font-medium text-foreground/80 hover:text-foreground"
          >
            <Phone className="h-4 w-4" /> {PHONE}
          </a>
          <a
            href="#book"
            className="inline-flex items-center gap-2 rounded-full bg-foreground text-background px-4 sm:px-5 py-2.5 text-sm font-semibold hover:bg-foreground/90 transition-all shadow-soft"
          >
            Book <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </header>
  );
}

/* ---------------- HERO ---------------- */
function Hero() {
  return (
    <section id="top" className="relative isolate">
      {/* Ambient blobs */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-grain" />
      <div
        aria-hidden
        className="absolute -z-10 top-20 -left-24 h-72 w-72 rounded-full bg-teal/30 blur-3xl animate-gentle-pulse"
        style={{ backgroundColor: "color-mix(in oklab, var(--teal) 35%, transparent)" }}
      />
      <div
        aria-hidden
        className="absolute -z-10 top-40 right-0 h-80 w-80 rounded-full blur-3xl animate-gentle-pulse"
        style={{
          backgroundColor: "color-mix(in oklab, var(--magenta) 25%, transparent)",
          animationDelay: "1.5s",
        }}
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 pt-14 sm:pt-20 pb-16 sm:pb-24">
        <div className="grid lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 backdrop-blur px-4 py-1.5 text-xs font-medium text-muted-foreground">
              <span
                className="h-2 w-2 rounded-full bg-leaf animate-pulse"
                style={{ backgroundColor: "var(--leaf)" }}
              />
              Accepting new clients · In-person & online
            </div>
            <h1 className="mt-6 font-display text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-7xl font-medium tracking-tight">
              A gentle space <br />
              to feel <span className="italic text-gradient-brand">heard</span>,<br />
              understood, and whole.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground leading-relaxed">
              Compassionate, evidence-based counselling psychology in Perambur, Chennai with{" "}
              <span className="text-foreground font-medium">
                Dr. M. Abdul Razack, M.Sc (Coun Psych)., M.A., M.Phil., Ph.D.
              </span>{" "}
              — helping you navigate stress, anger, anxiety, relationships, trauma and everything in
              between.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#book"
                className="group inline-flex items-center gap-2 rounded-full bg-foreground text-background px-6 py-3.5 text-sm font-semibold shadow-soft hover:shadow-glow transition-all"
              >
                <Calendar className="h-4 w-4" /> Book an appointment
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href={`tel:${PHONE_TEL}`}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3.5 text-sm font-semibold hover:bg-accent transition-colors"
              >
                <Phone className="h-4 w-4" /> Call {PHONE}
              </a>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4" style={{ color: "var(--teal)" }} /> 100%
                confidential
              </div>
              <div className="flex items-center gap-2">
                <GraduationCap className="h-4 w-4" style={{ color: "var(--purple)" }} /> M.Sc (Coun
                Psych) · M.A · M.Phil · Ph.D.
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" style={{ color: "var(--magenta)" }} /> Same-week sessions
              </div>
            </div>
          </div>

          {/* Hero visual */}
          <div className="relative">
            <div className="relative aspect-[4/5] rounded-[2.2rem] overflow-hidden shadow-soft ring-1 ring-black/5">
              <img
                src={heroImg}
                alt="Warm, softly lit therapy room with plants and comfortable seating"
                width={1600}
                height={1400}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent" />
            </div>

            {/* Floating card: rating */}
            <div className="absolute -left-4 sm:-left-10 top-10 bg-card rounded-2xl shadow-soft border border-border/60 p-4 pr-5 flex items-center gap-3 animate-float-slow">
              <img src={logo} alt="" width={40} height={40} className="h-10 w-10" />
              <div className="text-sm">
                <div className="font-semibold">8+ years</div>
                <div className="text-muted-foreground text-xs">of clinical practice</div>
              </div>
            </div>

            {/* Floating card: session */}
            <div
              className="absolute -right-3 sm:-right-8 bottom-8 bg-card rounded-2xl shadow-soft border border-border/60 p-4 max-w-[15rem] animate-float-slow"
              style={{ animationDelay: "1.2s" }}
            >
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
                <Leaf className="h-3.5 w-3.5" style={{ color: "var(--leaf)" }} /> Today
              </div>
              <div className="mt-1 font-display text-lg font-medium leading-tight">
                Your first step feels lighter than you'd think.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- TRUST STRIP ---------------- */
function TrustStrip() {
  const items = [
    { n: "1,000+", l: "Sessions delivered" },
    { n: "8+ yrs", l: "Clinical experience" },
    { n: "Ph.D.", l: "Counselling Psychology" },
    { n: "4.1", l: "Client-rated care" },
  ];
  return (
    <section className="border-y border-border/60 bg-card/50">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-8 grid grid-cols-2 md:grid-cols-4 gap-6">
        {items.map((it) => (
          <div key={it.l} className="text-center md:text-left">
            <div className="font-display text-2xl sm:text-3xl font-semibold">{it.n}</div>
            <div className="text-xs sm:text-sm text-muted-foreground mt-1">{it.l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- SERVICES ---------------- */
function Services() {
  const services = [
    {
      icon: Brain,
      tone: "teal",
      title: "Stress & Anxiety",
      body: "Reduce racing thoughts and reclaim calm through proven cognitive and mindfulness-based techniques tailored to your needs.",
    },
    {
      icon: Heart,
      tone: "magenta",
      title: "Anger Management",
      body: "Understand your triggers and build healthier ways to express and channel anger without letting it control you.",
    },
    {
      icon: Users,
      tone: "purple",
      title: "Depression & Mood",
      body: "Move through low moods with support, structure and skills that gently rebuild energy and hope.",
    },
    {
      icon: Sparkles,
      tone: "leaf",
      title: "Family & Relationships",
      body: "Improve communication, resolve conflict, and build deeper trust — for couples, families and relationships of all kinds.",
    },
    {
      icon: Sun,
      tone: "heart",
      title: "Trauma & Recovery",
      body: "Trauma-informed care in a safe, unhurried environment focused on your pace, your safety and your healing.",
    },
    {
      icon: ShieldCheck,
      tone: "teal",
      title: "Personal Growth & Life Transitions",
      body: "Clarify values, build confidence and navigate career changes, grief, parenthood or any big life moment.",
    },
  ];
  return (
    <section id="services" className="mx-auto max-w-7xl px-5 sm:px-8 py-24 sm:py-32">
      <div className="max-w-2xl">
        <div className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
          What we offer
        </div>
        <h2 className="mt-3 font-display text-4xl sm:text-5xl font-medium tracking-tight">
          Therapy tailored to <span className="italic text-gradient-brand">where you are</span>.
        </h2>
        <p className="mt-4 text-muted-foreground text-lg">
          Every person's story is different. Sessions are shaped around your goals, your pace, and
          what feels right for you.
        </p>
      </div>

      <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {services.map(({ icon: Icon, tone, title, body }) => (
          <article
            key={title}
            className="group relative rounded-3xl border border-border/70 bg-card p-7 hover:shadow-soft transition-all hover:-translate-y-1"
          >
            <div
              className="h-12 w-12 rounded-2xl grid place-items-center mb-5 transition-transform group-hover:scale-110"
              style={{
                backgroundColor: `color-mix(in oklab, var(--${tone}) 18%, transparent)`,
                color: `var(--${tone})`,
              }}
            >
              <Icon className="h-6 w-6" />
            </div>
            <h3 className="font-display text-xl font-semibold">{title}</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ---------------- ABOUT ---------------- */
function About() {
  return (
    <section id="about" className="relative">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-24 sm:py-32">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <div className="relative">
            <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-soft ring-1 ring-black/5 max-w-md">
              <img
                src={drImg}
                alt="Dr. M. Abdul Razack, Counselling Psychologist"
                width={1000}
                height={1200}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div
              aria-hidden
              className="absolute -bottom-6 -right-2 sm:-right-8 h-40 w-40 rounded-full blur-3xl -z-10"
              style={{ backgroundColor: "color-mix(in oklab, var(--purple) 30%, transparent)" }}
            />
            <div
              aria-hidden
              className="absolute -top-6 -left-6 h-32 w-32 rounded-full blur-3xl -z-10"
              style={{ backgroundColor: "color-mix(in oklab, var(--leaf) 30%, transparent)" }}
            />
          </div>

          <div>
            <div className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
              Meet your therapist
            </div>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-medium tracking-tight">
              Dr. M. Abdul Razack
            </h2>
            <div className="mt-2 text-muted-foreground">
              M.Sc (Coun Psych)., M.A., M.Phil., Ph.D. — Counselling Psychologist
            </div>

            <p className="mt-6 text-lg leading-relaxed text-foreground/85">
              For over 8 years, Dr. Razack has helped individuals, couples and families across
              Perambur and Chennai find clarity, resilience and meaning. His approach blends warmth
              with evidence-based methods drawn from CBT, ACT, humanistic and mindfulness
              traditions.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Specializing in stress, anger, depression, anxiety, trauma and family relationships —
              you'll find no judgement here, just steady, thoughtful conversation that meets you
              exactly where you are.
            </p>

            <ul className="mt-8 grid sm:grid-cols-2 gap-3">
              {[
                "Doctorate in Counselling Psychology",
                "Trauma-informed practice",
                "CBT, ACT & mindfulness-based",
                "Individuals, couples & families",
                "Stress, anger & anxiety specialist",
                "Perambur, Chennai",
              ].map((x) => (
                <li key={x} className="flex items-start gap-2 text-sm">
                  <span
                    className="mt-1.5 h-2 w-2 rounded-full shrink-0"
                    style={{ backgroundColor: "var(--teal)" }}
                  />
                  <span>{x}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- APPROACH ---------------- */
function Approach() {
  const steps = [
    {
      n: "01",
      title: "Reach out",
      body: "Call or book online. A short, no-pressure conversation to understand what you're looking for.",
    },
    {
      n: "02",
      title: "First session",
      body: "We talk. You share what feels comfortable, we co-create a direction that fits your goals.",
    },
    {
      n: "03",
      title: "Ongoing care",
      body: "Weekly or fortnightly sessions, with practical tools you can use between meetings.",
    },
  ];
  return (
    <section id="approach" className="relative bg-card/60 border-y border-border/60">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-24 sm:py-32">
        <div className="max-w-2xl">
          <div className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
            How it works
          </div>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-medium tracking-tight">
            Simple, warm, and at <span className="italic text-gradient-brand">your pace</span>.
          </h2>
        </div>
        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {steps.map((s, i) => (
            <div
              key={s.n}
              className="relative rounded-3xl bg-background border border-border/70 p-8"
            >
              <div
                className="font-display text-5xl font-semibold"
                style={{ color: ["var(--teal)", "var(--purple)", "var(--magenta)"][i] }}
              >
                {s.n}
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- TESTIMONIALS ---------------- */
function Testimonials() {
  const items = [
    {
      q: "I finally felt heard without being judged. Dr. Razack gave me tools I still use every day.",
      a: "— A., 32",
    },
    {
      q: "Kind, patient and deeply insightful. My anxiety no longer runs my mornings.",
      a: "— S., 27",
    },
    {
      q: "Our marriage found its footing again. We're grateful for the safe space to talk honestly.",
      a: "— R. & P.",
    },
  ];
  return (
    <section className="mx-auto max-w-7xl px-5 sm:px-8 py-24 sm:py-32">
      <div className="max-w-2xl">
        <div className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
          In their words
        </div>
        <h2 className="mt-3 font-display text-4xl sm:text-5xl font-medium tracking-tight">
          Small shifts, <span className="italic text-gradient-brand">real change</span>.
        </h2>
      </div>
      <div className="mt-12 grid md:grid-cols-3 gap-5">
        {items.map((t, i) => (
          <figure
            key={i}
            className="rounded-3xl border border-border/70 bg-card p-7 flex flex-col justify-between"
          >
            <Quote
              className="h-6 w-6"
              style={{ color: ["var(--teal)", "var(--magenta)", "var(--purple)"][i] }}
            />
            <blockquote className="mt-4 font-display text-lg leading-snug text-foreground/90">
              "{t.q}"
            </blockquote>
            <figcaption className="mt-6 text-sm text-muted-foreground">{t.a}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */
function FAQ() {
  const faqs = [
    {
      q: "How do I book my first session?",
      a: "Call +91 88079 14268 or use the booking form below. We'll confirm a time that works for you, usually within the same week.",
    },
    {
      q: "Do you offer online sessions?",
      a: "Yes. Sessions are available both in-person at our Chennai clinic and securely online, wherever you are.",
    },
    {
      q: "How long is each session?",
      a: "Standard sessions are 50 minutes. Couples and first sessions may run a little longer — we'll let you know in advance.",
    },
    {
      q: "Is what I share confidential?",
      a: "Absolutely. Everything discussed remains private, in line with professional ethical guidelines. You are always in control of your story.",
    },
  ];
  return (
    <section id="faq" className="mx-auto max-w-4xl px-5 sm:px-8 py-24 sm:py-32">
      <div className="text-center">
        <div className="text-xs uppercase tracking-[0.22em] text-muted-foreground">Questions</div>
        <h2 className="mt-3 font-display text-4xl sm:text-5xl font-medium tracking-tight">
          Good to know before you start
        </h2>
      </div>
      <div className="mt-12 divide-y divide-border/70 rounded-3xl border border-border/70 bg-card">
        {faqs.map((f, i) => (
          <details key={i} className="group p-6 sm:p-7 open:bg-accent/40 transition-colors">
            <summary className="flex items-center justify-between cursor-pointer list-none font-display text-lg font-medium">
              {f.q}
              <span
                className="ml-4 h-8 w-8 grid place-items-center rounded-full border border-border shrink-0 transition-transform group-open:rotate-45"
                aria-hidden
              >
                +
              </span>
            </summary>
            <p className="mt-3 text-muted-foreground leading-relaxed">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

/* ---------------- CTA ---------------- */
function CTA() {
  return (
    <section id="book" className="mx-auto max-w-7xl px-5 sm:px-8 pb-24 sm:pb-32">
      <div
        className="relative overflow-hidden rounded-[2.5rem] p-8 sm:p-14 lg:p-20 shadow-soft"
        style={{
          background:
            "linear-gradient(135deg, color-mix(in oklab, var(--teal) 22%, var(--cream)) 0%, color-mix(in oklab, var(--purple) 18%, var(--cream)) 55%, color-mix(in oklab, var(--magenta) 20%, var(--cream)) 100%)",
        }}
      >
        <div
          aria-hidden
          className="absolute -top-24 -right-24 h-72 w-72 rounded-full blur-3xl animate-gentle-pulse"
          style={{ backgroundColor: "color-mix(in oklab, var(--magenta) 40%, transparent)" }}
        />
        <div
          aria-hidden
          className="absolute -bottom-32 -left-24 h-80 w-80 rounded-full blur-3xl animate-gentle-pulse"
          style={{
            backgroundColor: "color-mix(in oklab, var(--teal) 40%, transparent)",
            animationDelay: "1s",
          }}
        />

        <div className="relative grid lg:grid-cols-[1.2fr_1fr] gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-background/60 backdrop-blur px-4 py-1.5 text-xs font-medium">
              <Heart className="h-3.5 w-3.5" style={{ color: "var(--heart)" }} /> Reaching out is
              the first step
            </div>
            <h2 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.05]">
              You don't have to <br />
              carry it alone.
            </h2>
            <p className="mt-5 max-w-lg text-foreground/80 text-lg leading-relaxed">
              Book a confidential session with Dr. M. Abdul Razack. We'll get back to you within one
              business day.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`tel:${PHONE_TEL}`}
                className="inline-flex items-center gap-2 rounded-full bg-foreground text-background px-6 py-3.5 text-sm font-semibold shadow-soft hover:shadow-glow transition-all"
              >
                <Phone className="h-4 w-4" /> Call {PHONE}
              </a>
              <a
                href={`https://wa.me/${PHONE_TEL.replace("+", "")}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-foreground/20 bg-background/70 backdrop-blur px-6 py-3.5 text-sm font-semibold hover:bg-background transition-colors"
              >
                <Calendar className="h-4 w-4" /> Message on WhatsApp
              </a>
            </div>

            <div className="mt-8 grid sm:grid-cols-2 gap-4 max-w-lg">
              <ContactRow icon={MapPin} label="Visit us" value={ADDRESS} />
              <ContactRow icon={Clock} label="Hours" value="Mon – Sat · 10am – 8pm" />
            </div>
            <div className="mt-4">
              <a
                href={GMAPS_DIR}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-foreground/70 hover:text-foreground underline underline-offset-2"
              >
                <MapPin className="h-3.5 w-3.5" /> Get directions on Google Maps
              </a>
            </div>
          </div>

          {/* Quick form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const f = e.currentTarget as HTMLFormElement;
              const data = new FormData(f);
              const name = data.get("name");
              const msg = data.get("msg");
              const body = encodeURIComponent(
                `Hi Dr. Razack,\n\nMy name is ${name}.\n\n${msg}\n\nThank you.`,
              );
              window.location.href = `https://wa.me/${PHONE_TEL.replace("+", "")}?text=${body}`;
            }}
            className="relative rounded-3xl bg-background/85 backdrop-blur-xl border border-border/60 p-6 sm:p-8 shadow-soft"
          >
            <div className="font-display text-2xl font-medium">Request a callback</div>
            <p className="text-sm text-muted-foreground mt-1">
              Share a few details — we'll be in touch shortly.
            </p>
            <div className="mt-5 space-y-3">
              <Field name="name" label="Your name" placeholder="Priya" required />
              <Field
                name="phone"
                label="Phone or email"
                placeholder="+91 · your@email.com"
                required
              />
              <div>
                <label className="text-xs font-medium text-muted-foreground">
                  What's on your mind?
                </label>
                <textarea
                  name="msg"
                  rows={3}
                  placeholder="A short note about what you'd like to talk about…"
                  className="mt-1.5 w-full rounded-2xl border border-border bg-card px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ring/60 transition"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-foreground text-background px-5 py-3.5 text-sm font-semibold hover:bg-foreground/90 transition"
              >
                Send request <ArrowRight className="h-4 w-4" />
              </button>
              <p className="text-[11px] text-muted-foreground text-center pt-1">
                Your details stay private. We reply within one business day.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

function ContactRow({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="h-10 w-10 shrink-0 grid place-items-center rounded-2xl bg-background/70 border border-border/60">
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0">
        <div className="text-[11px] uppercase tracking-widest text-muted-foreground">{label}</div>
        <div className="text-sm font-medium leading-snug">{value}</div>
      </div>
    </div>
  );
}

function Field({
  name,
  label,
  placeholder,
  required,
}: {
  name: string;
  label: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="text-xs font-medium text-muted-foreground">{label}</label>
      <input
        name={name}
        placeholder={placeholder}
        required={required}
        className="mt-1.5 w-full rounded-2xl border border-border bg-card px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ring/60 transition"
      />
    </div>
  );
}

/* ---------------- FOOTER ---------------- */
function Footer() {
  return (
    <footer className="border-t border-border/60 bg-card/50">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <img src={logo} alt="" width={44} height={44} className="h-11 w-11" />
            <div>
              <div className="font-display text-xl font-semibold">Mind Clinic</div>
              <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                Counselling · Chennai
              </div>
            </div>
          </div>
          <p className="mt-5 text-sm text-muted-foreground max-w-md leading-relaxed">
            A warm, confidential counselling practice led by Dr. M. Abdul Razack, Ph.D. — helping
            people across Chennai find clarity and calm.
          </p>
        </div>

        <div>
          <div className="text-xs uppercase tracking-widest text-muted-foreground mb-4">Visit</div>
          <div className="text-sm leading-relaxed">{ADDRESS}</div>
          <a
            href={GMAPS_DIR}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground underline underline-offset-2"
          >
            <MapPin className="h-3 w-3" /> Open in Google Maps
          </a>
          <div className="mt-3 overflow-hidden rounded-2xl border border-border/60">
            <iframe
              src={GMAPS_EMBED}
              width="100%"
              height="160"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mind Clinic location on Google Maps"
            />
          </div>
        </div>

        <div>
          <div className="text-xs uppercase tracking-widest text-muted-foreground mb-4">
            Contact
          </div>
          <a href={`tel:${PHONE_TEL}`} className="block text-sm hover:underline">
            {PHONE}
          </a>
          <a
            href={`https://wa.me/${PHONE_TEL.replace("+", "")}`}
            target="_blank"
            rel="noreferrer"
            className="block text-sm text-muted-foreground hover:text-foreground mt-1"
          >
            WhatsApp
          </a>
          <a
            href="#book"
            className="block text-sm text-muted-foreground hover:text-foreground mt-1"
          >
            Book online
          </a>
        </div>
      </div>
      <div className="border-t border-border/60">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <div>
            © {new Date().getFullYear()} Mind Clinic · Dr. M. Abdul Razack. All rights reserved.
          </div>
          <div>Crafted with care in Chennai.</div>
        </div>
      </div>
    </footer>
  );
}
