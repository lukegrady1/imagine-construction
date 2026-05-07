"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/Button";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { CTABanner } from "@/components/CTABanner";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const services = [
  {
    eyebrow: "Kitchens",
    headline: "Where mornings begin and evenings unwind.",
    paragraphs: [
      "A kitchen remodel isn't just about aesthetics — it's about making the most-used room in your home work the way your life actually works. We handle everything from cabinetry and countertops to plumbing, electrical, and full layout reconfiguration.",
      "Whether you're opening up a galley kitchen or building your dream island, we'll guide the process from design through final walk-through — on time, on budget, and built to last.",
    ],
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1920&q=80",
    href: "/services/kitchens",
  },
  {
    eyebrow: "Bathrooms",
    headline: "Your morning starts here.",
    paragraphs: [
      "A great bathroom renovation balances function, durability, and the kind of finish quality you feel every time you step in. We specialize in showers, tile work, vanities, plumbing, and accessibility features — all done right the first time.",
      "From a simple refresh to a full gut-and-rebuild, we bring the same care and precision to every bathroom we touch.",
    ],
    image: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=1920&q=80",
    href: "/services/bathrooms",
  },
  {
    eyebrow: "Interior & Exterior",
    headline: "The rest of the house, handled.",
    paragraphs: [
      "Room additions, basement finishing, deck construction, siding, windows, doors — if it's part of your home, we build it. Our interior and exterior remodeling services cover the full scope of what homeowners actually need.",
      "We bring the same attention to detail to a deck build as we do to a kitchen island. Every project gets a dedicated plan, clear communication, and craftsmanship that holds up for decades.",
    ],
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=80",
    href: "/services/remodeling",
  },
];

export default function ServicesPage() {
  return (
    <main className="bg-bone text-ink">
      {/* ── Hero ── */}
      <section className="relative flex min-h-[60vh] items-center justify-center bg-ink text-bone px-6 py-32">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <SectionEyebrow>Services</SectionEyebrow>
          <h1 className="mt-4 font-display text-5xl md:text-7xl tracking-tight">
            Build it once. Build it right.
          </h1>
          <p className="mt-6 max-w-xl mx-auto font-body text-lg text-stone">
            Kitchen remodels, bathroom renovations, and interior &amp; exterior
            remodeling throughout central Massachusetts — all from the team at{" "}
            <em className="font-display italic">Imagine</em>.
          </p>
        </motion.div>
      </section>

      {/* ── Alternating Feature Blocks ── */}
      {services.map((service, i) => {
        const imageLeft = i % 2 === 0;
        return (
          <section
            key={service.eyebrow}
            className="grid min-h-[80vh] lg:grid-cols-2"
          >
            {/* Image */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className={`relative min-h-[50vh] ${
                imageLeft ? "" : "lg:order-2"
              }`}
            >
              <Image
                src={service.image}
                alt={service.eyebrow}
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </motion.div>

            {/* Copy */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className={`flex flex-col justify-center px-8 py-20 md:px-16 lg:px-20 ${
                imageLeft ? "" : "lg:order-1"
              }`}
            >
              <SectionEyebrow>{service.eyebrow}</SectionEyebrow>
              <h2 className="mt-4 font-display text-4xl md:text-5xl tracking-tight">
                {service.headline}
              </h2>
              {service.paragraphs.map((p, j) => (
                <p
                  key={j}
                  className="mt-5 max-w-lg font-body text-graphite leading-relaxed"
                >
                  {p}
                </p>
              ))}
              <div className="mt-8">
                <Button href={service.href}>Learn more</Button>
              </div>
            </motion.div>
          </section>
        );
      })}

      {/* ── Cross-service Note Strip ── */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="border-y border-hairline bg-paper px-6 py-20 text-center"
      >
        <p className="mx-auto max-w-2xl font-display text-2xl md:text-3xl tracking-tight text-ink">
          Not sure which service fits? We&rsquo;ll talk it through during your
          free consultation.
        </p>
        <div className="mt-8">
          <Button href="/contact">Book a free consultation</Button>
        </div>
      </motion.section>

      {/* ── CTA Banner ── */}
      <CTABanner />
    </main>
  );
}
