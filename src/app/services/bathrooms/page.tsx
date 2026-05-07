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
  "Shower & tub installation",
  "Tile work",
  "Vanities & cabinetry",
  "Plumbing",
  "Flooring",
  "Lighting",
  "Accessibility features",
  "Layout optimization",
];

const suppliers = [
  "Kohler",
  "Daltile",
  "American Standard",
  "Porcelanosa",
  "Moen",
  "Shaw Floors",
  "Schluter",
  "Delta",
];

const galleryImages = [
  "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&q=80",
  "https://images.unsplash.com/photo-1604014237800-1c9102c219da?w=800&q=80",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
  "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80",
];

export default function BathroomsPage() {
  return (
    <main className="bg-bone text-ink">
      {/* ── Hero ── */}
      <section className="relative min-h-[70vh] flex items-end">
        <Image
          src="https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=1920&q=80"
          alt="Bathroom renovation by Imagine Construction"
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
          <SectionEyebrow>Bathrooms</SectionEyebrow>
          <h1 className="mt-4 font-display text-5xl md:text-7xl tracking-tight max-w-3xl">
            Your morning starts here.
          </h1>
          <p className="mt-6 max-w-xl font-body text-lg text-stone">
            Complete bathroom renovations throughout central Massachusetts —
            built for durability, comfort, and the kind of finish you feel every
            day.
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
            Everything your bathroom needs.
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
              beforeImage={{ src: "https://images.unsplash.com/photo-1604014237800-1c9102c219da?w=1200&q=80", alt: "Before bathroom renovation", width: 1600, height: 1000 }}
              afterImage={{ src: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=1920&q=80", alt: "After bathroom renovation", width: 1600, height: 1000 }}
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
            What does a bathroom cost?
          </h2>
          <p className="mt-8 font-body text-graphite leading-relaxed">
            Most bathroom renovations in our area fall between{" "}
            <strong className="text-ink">$15,000 and $50,000+</strong>. A
            straightforward tub-to-shower conversion with new tile and a vanity
            swap sits at the lower end, while a full primary bathroom
            gut — expanding the footprint, relocating plumbing, heated floors,
            and custom tilework — lands higher. We provide a detailed,
            transparent estimate before work begins so you know exactly where
            every dollar goes. Your free consultation is the first step.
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
            Recent bathroom projects.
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
                alt={`Bathroom project ${i + 1}`}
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
