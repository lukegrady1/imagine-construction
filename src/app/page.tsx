"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/Button";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { CTABanner } from "@/components/CTABanner";
import { StatCounter } from "@/components/StatCounter";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
};

// Services data
const services = [
  {
    index: "01",
    title: "Kitchens",
    description:
      "Custom kitchen design and installation, from layout to final cabinetry pull.",
    href: "/services/kitchens",
    image:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80",
  },
  {
    index: "02",
    title: "Bathrooms",
    description:
      "Complete bathroom renovations — tile, fixtures, vanities, and smart layouts.",
    href: "/services/bathrooms",
    image:
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&q=80",
  },
  {
    index: "03",
    title: "Interior & Exterior",
    description:
      "Additions, basements, decks, siding, and everything in between.",
    href: "/services/remodeling",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
  },
];

// Process steps
const steps = [
  { num: "01", label: "Consultation", desc: "Free in-home visit, 60–90 min" },
  { num: "02", label: "Design", desc: "Measurements, layout, samples" },
  { num: "03", label: "Proposal", desc: "Fixed scope, fixed price, contract" },
  { num: "04", label: "Build", desc: "Clean site, weekly check-ins" },
  { num: "05", label: "Walkthrough", desc: "Punch list, warranty, follow-up" },
];

// Reviews
const reviews = [
  {
    quote:
      "They treated our home like it was their own. The attention to detail in our kitchen remodel was beyond anything we expected.",
    name: "Sarah M.",
    town: "Worcester, MA",
    project: "Kitchen Remodel",
  },
  {
    quote:
      "From the first consultation to the final walkthrough, the entire process was transparent and professional. We couldn't be happier.",
    name: "David & Lisa R.",
    town: "Leominster, MA",
    project: "Bathroom Renovation",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ────────────────────────────────────────────────────────────────
          SECTION 1 — HERO
      ──────────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen max-h-[900px] flex">
        {/* Left side — ink */}
        <div className="relative z-10 w-full lg:w-[55%] bg-ink flex items-center justify-center px-6 lg:px-16 py-32">
          <div>
            <motion.h1
              className="font-display text-bone text-5xl md:text-6xl lg:text-7xl xl:text-[96px] leading-[0.95]"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.5,
                duration: 1.2,
                ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
              }}
            >
              <em className="italic">Imagine</em>&nbsp; the&nbsp;change.
              <br />
              Experience the&nbsp;difference.
            </motion.h1>

            <motion.p
              className="mt-6 text-stone text-lg lg:text-xl max-w-[480px] leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
              Kitchen and bathroom remodels built by a small Massachusetts team
              that still believes in real craftsmanship.
            </motion.p>

            <motion.div
              className="mt-10 flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 0.8 }}
            >
              <Button href="/contact" variant="primary">
                Book a Free Consultation →
              </Button>
              <Button
                href="/portfolio"
                variant="secondary"
                className="border-bone/30 text-bone hover:bg-bone hover:text-ink"
              >
                See Our Work
              </Button>
            </motion.div>
          </div>
        </div>

        {/* Brass vertical rule at seam */}
        <div className="hidden lg:block absolute left-[55%] top-0 bottom-0 w-[1px] bg-brass z-20" />

        {/* Right side — hero image */}
        <div className="hidden lg:block w-[45%] relative">
          <Image
            src="/hero.PNG"
            alt="Bathroom remodel by Imagine Construction"
            fill
            sizes="55vw"
            className="object-cover"
            priority
            unoptimized
          />
          <div className="absolute inset-0 bg-ink/30" />
        </div>

        {/* Mobile background image */}
        <div className="lg:hidden absolute inset-0 -z-0">
          <Image
            src="/hero.PNG"
            alt="Bathroom remodel by Imagine Construction"
            fill
            sizes="100vw"
            className="object-cover opacity-20"
            priority
            unoptimized
          />
        </div>

        {/* Scroll cue */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <div className="w-[1px] h-10 bg-bone/40" />
          <span className="text-bone/40 text-xs mt-1">↓</span>
        </motion.div>
      </section>

      {/* ────────────────────────────────────────────────────────────────
          SECTION 2 — POSITIONING STATEMENT
      ──────────────────────────────────────────────────────────────── */}
      <section className="py-section-y-sm lg:py-section-y bg-bone">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <motion.div className="lg:col-span-5" {...fadeUp}>
              <SectionEyebrow>Our Promise</SectionEyebrow>
              <h2 className="mt-6 font-display text-3xl md:text-4xl lg:text-[56px] leading-[1.05] text-ink">
                <em className="italic">Real</em> craftsmanship.
                <br />
                Real value.
                <br />
                A remodel that&nbsp;lasts.
              </h2>
            </motion.div>

            <motion.div
              className="lg:col-span-6 lg:col-start-7 flex flex-col justify-center"
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: 0.15 }}
            >
              <p className="text-lg lg:text-xl text-graphite leading-relaxed">
                You deserve a team that cares about your project as much as you
                do. We&apos;re not a big-name franchise. We&apos;re a small
                Massachusetts business built on quality, integrity, and the kind
                of attention to detail you can only get from people who do the
                work themselves.
              </p>
              <div className="mt-8">
                <Button href="/about" variant="link">
                  Read our story →
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────────────
          SECTION 3 — SERVICES GRID
      ──────────────────────────────────────────────────────────────── */}
      <section className="py-section-y-sm lg:py-section-y bg-bone">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-12">
          <motion.div {...fadeUp}>
            <SectionEyebrow>What We Build</SectionEyebrow>
            <h2 className="mt-6 font-display text-3xl md:text-4xl lg:text-[56px] leading-[1.05] text-ink max-w-2xl">
              Kitchens, baths, and the rooms in&nbsp;between.
            </h2>
          </motion.div>

          <div className="mt-12 lg:mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={service.href}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: i * 0.1 }}
              >
                <Link
                  href={service.href}
                  className="group block border border-hairline hover:border-ink transition-colors duration-300 rounded-[2px] overflow-hidden"
                >
                  <div className="aspect-[16/10] relative overflow-hidden">
                    <Image
                      src={service.image}
                      alt={`${service.title} remodeling by Imagine Construction`}
                      fill
                      className="object-cover transition-transform duration-600 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-6 lg:p-8 bg-bone">
                    <div className="eyebrow text-stone">
                      {service.index} — {service.title}
                    </div>
                    <p className="mt-3 text-graphite text-sm leading-relaxed">
                      {service.description}
                    </p>
                    <div className="mt-4 text-sm text-brass font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                      Explore {service.title.toLowerCase()}
                      <span className="transition-transform duration-200 group-hover:translate-x-1">
                        →
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────────────
          SECTION 4 — FEATURED BEFORE & AFTER
      ──────────────────────────────────────────────────────────────── */}
      <section className="py-section-y-sm lg:py-20 bg-ink">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-12">
          <motion.div {...fadeUp}>
            <SectionEyebrow light>The Difference</SectionEyebrow>
            <h2 className="mt-6 font-display text-bone text-3xl md:text-4xl lg:text-6xl leading-tight">
              Drag the <em className="italic">line.</em>
            </h2>
            <p className="mt-4 text-stone text-lg max-w-xl">
              Hover or drag the divider to compare. Each is a real project we
              built.
            </p>
          </motion.div>

          <motion.div
            className="mt-10"
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.2 }}
          >
            <BeforeAfterSlider
              beforeImage={{
                src: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1600&q=80",
                alt: "Kitchen before renovation",
                width: 1600,
                height: 1000,
              }}
              afterImage={{
                src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1600&q=80",
                alt: "Kitchen after renovation by Imagine Construction",
                width: 1600,
                height: 1000,
              }}
              aspectRatio="16/10"
              caption="Sterling Kitchen Remodel · Sterling, MA · 2024"
              priority
            />
          </motion.div>

          <motion.div
            className="mt-8"
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.3 }}
          >
            <Button href="/portfolio" variant="link" className="text-brass">
              See the full portfolio →
            </Button>
          </motion.div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────────────
          SECTION 5 — PROCESS TEASER
      ──────────────────────────────────────────────────────────────── */}
      <section className="py-section-y-sm lg:py-section-y bg-bone">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-12">
          <motion.div {...fadeUp}>
            <SectionEyebrow>How It Works</SectionEyebrow>
            <h2 className="mt-6 font-display text-3xl md:text-4xl lg:text-[56px] leading-[1.05] text-ink max-w-3xl">
              Five steps from kitchen-table sketch to final&nbsp;walk-through.
            </h2>
          </motion.div>

          <motion.div
            className="mt-12 lg:mt-16"
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.15 }}
          >
            {/* Desktop horizontal stepper */}
            <div className="hidden lg:flex items-start justify-between relative">
              {/* Connecting hairline */}
              <div className="absolute top-6 left-[10%] right-[10%] h-[1px] bg-hairline" />

              {steps.map((step) => (
                <div
                  key={step.num}
                  className="relative text-center flex-1 group"
                >
                  {/* Brass dot */}
                  <div className="relative z-10 mx-auto w-12 h-12 rounded-full border border-hairline bg-bone flex items-center justify-center group-hover:border-brass transition-colors">
                    <span className="font-display text-lg text-brass">
                      {step.num}
                    </span>
                  </div>
                  <div className="mt-4 font-display text-xl text-ink">
                    {step.label}
                  </div>
                  <div className="mt-2 text-sm text-stone max-w-[160px] mx-auto">
                    {step.desc}
                  </div>
                </div>
              ))}
            </div>

            {/* Mobile vertical stepper */}
            <div className="lg:hidden space-y-8">
              {steps.map((step) => (
                <div key={step.num} className="flex items-start gap-4">
                  <div className="w-12 h-12 shrink-0 rounded-full border border-hairline bg-bone flex items-center justify-center">
                    <span className="font-display text-lg text-brass">
                      {step.num}
                    </span>
                  </div>
                  <div>
                    <div className="font-display text-xl text-ink">
                      {step.label}
                    </div>
                    <div className="mt-1 text-sm text-stone">{step.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="mt-12 text-center lg:text-left"
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.25 }}
          >
            <Button href="/process" variant="link">
              See our full process →
            </Button>
          </motion.div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────────────
          SECTION 6 — STATS STRIP
      ──────────────────────────────────────────────────────────────── */}
      <section className="py-16 lg:py-20 bg-bone border-y border-hairline">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <StatCounter
              target={15}
              suffix="+"
              label="Years remodeling"
              sublabel="Massachusetts homes"
            />
            <StatCounter
              target={200}
              suffix="+"
              label="Projects completed"
              sublabel="in central MA"
            />
            <StatCounter
              target={100}
              suffix="%"
              label="MA-licensed & insured"
              sublabel="small-business team"
            />
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────────────
          SECTION 7 — REVIEWS
      ──────────────────────────────────────────────────────────────── */}
      <section className="py-section-y-sm lg:py-section-y bg-paper">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-12">
          <motion.div {...fadeUp}>
            <SectionEyebrow>What Clients Say</SectionEyebrow>
          </motion.div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
            {reviews.map((review, i) => (
              <motion.blockquote
                key={i}
                className="relative"
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: i * 0.15 }}
              >
                <p className="font-display italic text-xl lg:text-2xl text-ink leading-relaxed">
                  &ldquo;{review.quote}&rdquo;
                </p>
                <footer className="mt-6 text-sm text-stone">
                  <span className="text-graphite font-medium">
                    {review.name}
                  </span>
                  {" · "}
                  {review.town} · {review.project}
                </footer>
              </motion.blockquote>
            ))}
          </div>

          <motion.div className="mt-10" {...fadeUp}>
            <Button href="#" variant="link">
              Read all reviews on Google →
            </Button>
          </motion.div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────────────
          SECTION 8 — FINAL CTA BANNER
      ──────────────────────────────────────────────────────────────── */}
      <CTABanner />
    </>
  );
}
