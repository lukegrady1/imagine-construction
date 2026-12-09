"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/Button";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { CTABanner } from "@/components/CTABanner";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { LeadForm } from "@/components/LeadForm";
import { PhoneLink } from "@/components/PhoneLink";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
};

const services = [
  {
    title: "Kitchen Remodeling",
    description: "Custom kitchen design and installation, from layout to the final cabinet pull.",
    href: "/services/kitchens",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=900&q=80",
  },
  {
    title: "Bathroom Remodeling",
    description: "Complete bathroom renovations: tile, fixtures, vanities, and smarter layouts.",
    href: "/services/bathrooms",
    image: "/photos/bath-led-vanity.jpg",
  },
  {
    title: "Interior & Exterior",
    description: "Additions, basements, decks, siding, and everything in between.",
    href: "/services/remodeling",
    image: "/photos/attic-finished.jpg",
  },
];

const steps = [
  {
    title: "Free In-Home Consultation",
    desc: "Call or fill out the form. We visit your home, listen to what you want, and take measurements, at no cost.",
  },
  {
    title: "Design & Fixed-Price Plan",
    desc: "We lay out the design, help you pick materials, and hand you a clear, fixed scope and price. No surprises.",
  },
  {
    title: "Build & Final Walkthrough",
    desc: "Our team builds with a clean site and weekly check-ins, then walks the finished space with you.",
  },
];

const reasons = [
  {
    title: "Licensed & Insured",
    desc: "Fully licensed and insured in Massachusetts, so your home and your investment are protected.",
    icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
  },
  {
    title: "Real Craftsmanship",
    desc: "The people who quote your job are the people who build it. Detail work is never handed off.",
    icon: "M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z",
  },
  {
    title: "Fixed, Honest Pricing",
    desc: "One clear proposal with a fixed scope and price, so you know exactly what you're getting.",
    icon: "M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2z",
  },
  {
    title: "Locally Owned & Operated",
    desc: "A small Sterling, MA business, not a big-name franchise. You'll always talk to the owner.",
    icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
  },
];

const towns = [
  "Sterling",
  "Worcester",
  "Leominster",
  "Fitchburg",
  "Clinton",
  "Lancaster",
  "Princeton",
  "Holden",
  "West Boylston",
  "Boylston",
  "Shrewsbury",
  "Westminster",
  "Bolton",
  "Hudson",
  "Marlborough",
  "Berlin",
];

const promises = ["Quick, reliable scheduling", "Transparent, fixed pricing", "Clean, respectful job sites", "Local remodelers near you"];

function Check() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

export default function HomePage() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <section className="on-dark relative pt-24">
        <div className="absolute inset-0 top-24 overflow-hidden">
          <Image
            src="/photos/bath-led-shower.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-[50%_35%]"
            priority
          />
          <div className="absolute inset-0 bg-ink/75" />
        </div>

        <div className="relative mx-auto max-w-[1320px] px-6 lg:px-10 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-paper/10 px-4 py-2 text-sm font-semibold text-paper backdrop-blur-sm">
              <span className="text-brass">
                <Check />
              </span>
              MA-Licensed &amp; Insured &middot; Free In-Home Consultations
            </div>
            <h1 className="mt-6 font-display text-paper text-[40px] sm:text-5xl md:text-6xl lg:text-[64px] leading-[1.06]">
              #1 Trusted <em>Kitchen &amp; Bath</em> Remodelers in Central MA
            </h1>
            <p className="mt-6 text-lg lg:text-xl text-paper/90 leading-relaxed max-w-xl">
              Imagine Construction delivers full kitchen, bathroom, and home remodels across Massachusetts, built by a
              small local team that focuses on quality materials, careful planning, and real craftsmanship.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-5">
              <Button href="#estimate" variant="primary">
                Get a Free Consultation
              </Button>
              <PhoneLink className="inline-flex items-center gap-2 text-lg font-bold text-paper hover:text-brass transition-colors">
                or call (978) 660-3629
              </PhoneLink>
            </div>
          </motion.div>

          <motion.div
            id="estimate"
            className="scroll-mt-32"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <LeadForm />
          </motion.div>
        </div>
      </section>

      {/* ── SERVICES ─────────────────────────────────────────────────── */}
      <section className="bg-bone py-20 lg:py-28">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <motion.div className="text-center max-w-3xl mx-auto" {...fadeUp}>
            <SectionEyebrow center>Our Services</SectionEyebrow>
            <h2 className="mt-4 font-display text-4xl md:text-5xl text-ink leading-[1.1]">
              One Team for Your Whole Remodel
            </h2>
            <p className="mt-5 text-lg text-graphite leading-relaxed">
              From a single bathroom refresh to a full kitchen rebuild, we handle design, permits, and construction under
              one roof.
            </p>
          </motion.div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {services.map((s, i) => (
              <motion.div key={s.href} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.1 }}>
                <Link href={s.href} className="group block">
                  <div className="relative aspect-[5/3] overflow-hidden rounded-2xl">
                    <Image
                      src={s.image}
                      alt={`${s.title} by Imagine Construction`}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="mt-6 font-display text-2xl text-ink group-hover:text-sky-deep transition-colors">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-graphite leading-relaxed font-medium">{s.description}</p>
                  <span className="mt-4 inline-flex items-center gap-1 font-bold text-brass-deep">
                    Learn more
                    <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3-STEP PROCESS ───────────────────────────────────────────── */}
      <section className="on-dark bg-ink py-20 lg:py-28">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <motion.h2 className="text-center font-display text-4xl md:text-5xl text-paper" {...fadeUp}>
            Our 3-Step Process
          </motion.h2>
          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                className="rounded-3xl bg-paper px-8 py-12 text-center"
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: i * 0.1 }}
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-sky text-ink font-display text-3xl">
                  {i + 1}
                </div>
                <h3 className="mt-8 font-display text-2xl text-ink">{step.title}</h3>
                <p className="mt-4 text-graphite leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
          <motion.div className="mt-12 text-center" {...fadeUp}>
            <Button href="/process" variant="link" className="!text-sky font-bold">
              See our full process &rarr;
            </Button>
          </motion.div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ────────────────────────────────────────────── */}
      <section className="bg-bone py-20 lg:py-28">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <motion.div className="text-center max-w-3xl mx-auto" {...fadeUp}>
            <h2 className="font-display text-4xl md:text-5xl text-ink">Why Choose Us?</h2>
            <p className="mt-6 text-lg text-graphite leading-relaxed">
              We&apos;re a small Massachusetts remodeling company specializing in{" "}
              <strong className="text-ink">kitchens, bathrooms, and whole-home renovations</strong>. You get the
              attention to detail you can only get from people who do the work themselves.
            </p>
          </motion.div>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {reasons.map((r, i) => (
              <motion.div
                key={r.title}
                className="rounded-3xl bg-paper px-7 py-12 text-center shadow-[0_10px_40px_-24px_rgba(14,42,71,0.35)]"
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: i * 0.08 }}
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brass text-ink">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d={r.icon} />
                  </svg>
                </div>
                <h3 className="mt-7 font-display text-2xl text-ink leading-tight">{r.title}</h3>
                <p className="mt-4 text-graphite leading-relaxed">{r.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BEFORE / AFTER ───────────────────────────────────────────── */}
      <section className="bg-paper py-20 lg:py-28">
        <div className="mx-auto max-w-[1100px] px-6 lg:px-10">
          <motion.div className="text-center max-w-3xl mx-auto" {...fadeUp}>
            <SectionEyebrow center>See the Difference</SectionEyebrow>
            <h2 className="mt-4 font-display text-4xl md:text-5xl text-ink leading-[1.1]">Before &amp; After</h2>
            <p className="mt-5 text-lg text-graphite">Drag the divider to compare. Every project is one we built.</p>
          </motion.div>
          <motion.div className="mt-12 mx-auto max-w-[480px]" {...fadeUp}>
            <BeforeAfterSlider
              beforeImage={{
                src: "/photos/bath-led-before.jpg",
                alt: "Dated bathroom with shower curtain and old vanity before renovation",
                width: 1178,
                height: 1338,
              }}
              afterImage={{
                src: "/photos/bath-led-vanity.jpg",
                alt: "Renovated bathroom with LED mirror, double floating vanity, and cove lighting by Imagine Construction",
                width: 1200,
                height: 1600,
              }}
              aspectRatio="3/4"
              caption="Full bathroom remodel by Imagine Construction"
            />
          </motion.div>
          <div className="mt-10 text-center">
            <Button href="/portfolio" variant="secondary">
              View Our Portfolio
            </Button>
          </div>
        </div>
      </section>

      {/* ── AREAS WE SERVE ───────────────────────────────────────────── */}
      <section className="on-dark bg-ink py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div {...fadeUp}>
            <h2 className="font-display text-4xl md:text-5xl text-paper text-center lg:text-left">Areas We Serve</h2>
            <p className="mt-5 text-lg text-paper/80 text-center lg:text-left">
              Based in Sterling, we remodel homes throughout Central Massachusetts and most of the state.
            </p>
            <ul className="mt-10 grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-5">
              {towns.map((t) => (
                <li key={t} className="flex items-center gap-3 text-lg font-bold text-paper">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brass text-ink">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.4}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <circle cx="12" cy="11" r="2.5" />
                    </svg>
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div className="overflow-hidden rounded-3xl border-4 border-paper/10" {...fadeUp}>
            <iframe
              title="Imagine Construction service area map"
              src="https://maps.google.com/maps?q=Sterling,%20MA&z=9&output=embed"
              className="block h-[420px] lg:h-[480px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </section>

      {/* ── PREMIUM REMODELING + FORM ────────────────────────────────── */}
      <section className="bg-bone py-20 lg:py-28">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div {...fadeUp}>
            <h2 className="font-display text-4xl md:text-5xl lg:text-[56px] text-ink leading-[1.06]">
              Premium Kitchen &amp; Bathroom Remodeling in Massachusetts
            </h2>
            <p className="mt-6 text-lg text-graphite leading-relaxed">
              You deserve a team that cares about your project as much as you do. We&apos;re not a big-name franchise;
              we&apos;re a small business built on quality, integrity, and doing the work ourselves.
            </p>
            <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {promises.map((p) => (
                <li key={p} className="flex items-center gap-3 font-bold text-ink">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sky-soft text-sky-deep">
                    <Check />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <Button href="tel:9786603629" variant="primary">
                Call Us (978) 660-3629
              </Button>
            </div>
          </motion.div>
          <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.1 }}>
            <LeadForm title="Get your free in-home consultation" />
          </motion.div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
