"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/Button";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { CTABanner } from "@/components/CTABanner";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const inclusions = [
  "Room additions",
  "Basement finishing",
  "Deck construction",
  "Siding & trim",
  "Window & door replacement",
  "Flooring",
  "Interior painting",
  "Structural modifications",
];

const suppliers = [
  "James Hardie",
  "Andersen Windows",
  "Trex",
  "TimberTech",
  "Shaw Floors",
  "Benjamin Moore",
  "Pella",
  "GAF",
];

const galleryImages = [
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
  "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
  "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80",
];

export default function RemodelingPage() {
  return (
    <main className="bg-bone text-ink">
      {/* ── Hero ── */}
      <section className="relative min-h-[70vh] flex items-end">
        <Image
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=80"
          alt="Interior remodel by Imagine Construction"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/30 to-transparent" />
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-20 text-bone"
        >
          <SectionEyebrow>Interior &amp; Exterior</SectionEyebrow>
          <h1 className="mt-4 font-display text-5xl md:text-7xl tracking-tight max-w-3xl">
            The rest of the house, handled.
          </h1>
          <p className="mt-6 max-w-xl font-body text-lg text-stone">
            Room additions, basements, decks, siding, windows, and everything in
            between — full-service remodeling from{" "}
            <em className="font-display italic">Imagine</em>.
          </p>
        </motion.div>
      </section>

      {/* ── What's Included ── */}
      <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <SectionEyebrow>What&rsquo;s Included</SectionEyebrow>
          <h2 className="mt-4 font-display text-4xl md:text-5xl tracking-tight">
            Inside and out — we cover it all.
          </h2>
        </motion.div>

        <div className="mt-16 grid gap-0 md:grid-cols-2">
          {inclusions.map((item, i) => (
            <motion.div
              key={item}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex items-baseline gap-6 border-t border-hairline py-6 pr-8"
            >
              <span className="font-display italic text-2xl text-brass tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-body text-lg text-graphite">{item}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Featured Project (Before/After) ── */}
      <section className="bg-ink text-bone px-6 py-24 md:py-32">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mx-auto max-w-6xl"
        >
          <SectionEyebrow>Featured Project</SectionEyebrow>
          <h2 className="mt-4 font-display text-4xl md:text-5xl tracking-tight">
            See the transformation.
          </h2>
          <div className="mt-12 overflow-hidden rounded-lg">
            <BeforeAfterSlider
              beforeImage={{ src: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80", alt: "Before remodeling", width: 1600, height: 1000 }}
              afterImage={{ src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=80", alt: "After remodeling", width: 1600, height: 1000 }}
              aspectRatio="16/10"
            />
          </div>
        </motion.div>
      </section>

      {/* ── Materials & Partners ── */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="border-y border-hairline bg-paper px-6 py-16"
      >
        <div className="mx-auto max-w-6xl">
          <p className="mb-8 text-center font-body text-sm uppercase tracking-widest text-stone">
            Materials &amp; Partners
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
            {suppliers.map((name) => (
              <span
                key={name}
                className="font-display text-xl text-graphite/40 select-none"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </motion.section>

      {/* ── Pricing Reality Check ── */}
      <section className="mx-auto max-w-3xl px-6 py-24 md:py-32 text-center">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <SectionEyebrow>Pricing</SectionEyebrow>
          <h2 className="mt-4 font-display text-4xl md:text-5xl tracking-tight">
            What does remodeling cost?
          </h2>
          <p className="mt-8 font-body text-graphite leading-relaxed">
            Interior and exterior projects vary widely by scope — a deck build
            or window replacement might start around{" "}
            <strong className="text-ink">$10,000</strong>, while a full room
            addition or major structural renovation can reach{" "}
            <strong className="text-ink">$150,000+</strong>. The range is broad
            because every home and every goal is different. That&rsquo;s why we
            start every project with a free in-home consultation: we walk your
            property, discuss your priorities, and deliver a transparent,
            line-item estimate — no guesswork, no pressure.
          </p>
          <div className="mt-8">
            <Button href="/contact">Get your estimate</Button>
          </div>
        </motion.div>
      </section>

      {/* ── Mini Gallery ── */}
      <section className="mx-auto max-w-6xl px-6 pb-24 md:pb-32">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <SectionEyebrow>Gallery</SectionEyebrow>
          <h2 className="mt-4 mb-12 font-display text-4xl tracking-tight">
            Recent remodeling projects.
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {galleryImages.map((src, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className={`relative overflow-hidden rounded-lg ${
                i % 2 === 0 ? "aspect-[3/4]" : "aspect-[4/5] mt-8"
              }`}
            >
              <Image
                src={src}
                alt={`Remodeling project ${i + 1}`}
                fill
                className="object-cover"
                sizes="(min-width: 768px) 25vw, 50vw"
              />
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <CTABanner />
    </main>
  );
}
