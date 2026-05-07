"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { CTABanner } from "@/components/CTABanner";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";

export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [visibleCount, setVisibleCount] = useState(9);

  const filtered =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <main className="bg-bone">
      {/* ── Hero ── */}
      <section className="px-6 pt-36 pb-20 md:pt-44 md:pb-28 max-w-5xl mx-auto text-center">
        <SectionEyebrow>Before &amp; After</SectionEyebrow>
        <h1 className="font-display text-4xl md:text-6xl text-ink mt-4 leading-tight">
          <em className="italic">Every</em> line is a project we built.
        </h1>
        <p className="mt-6 text-stone font-body text-lg max-w-2xl mx-auto">
          Drag the divider on any project to compare the before and after.
          Kitchen and bathroom remodels across central Massachusetts.
        </p>
      </section>

      {/* ── Filter Bar ── */}
      <nav className="max-w-6xl mx-auto px-6 mb-12 flex flex-wrap gap-3 justify-center">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => setActiveFilter(f.value)}
            className={`relative px-5 py-2 font-body text-sm tracking-wide transition-colors ${
              activeFilter === f.value
                ? "text-ink"
                : "text-stone hover:text-graphite"
            }`}
          >
            {f.label}
            {activeFilter === f.value && (
              <motion.span
                layoutId="filter-underline"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-brass rounded-full"
              />
            )}
          </button>
        ))}
      </nav>

      {/* ── Project Grid ── */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <AnimatePresence mode="popLayout">
          <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
            {filtered.slice(0, visibleCount).map((project, i) => {
              // Alternating pattern: 2-up large (3 cols each) then 3-up (2 cols each)
              const row = Math.floor(i / 5);
              const posInRow = i % 5;
              const isLargeCard = posInRow < 2;
              const colSpan = isLargeCard ? "md:col-span-3" : "md:col-span-2";

              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, delay: (i % 5) * 0.06 }}
                  className={`${colSpan} group`}
                >
                  <Link href={`/portfolio/${project.id}`} className="block">
                    <div className="rounded-xl overflow-hidden bg-paper border border-hairline">
                      <div className="relative aspect-[4/3]">
                        <BeforeAfterSlider
                          beforeImage={project.before}
                          afterImage={project.after}
                          aspectRatio="4/3"
                        />
                      </div>
                      <div className="p-5">
                        <h3 className="font-display text-lg text-ink group-hover:text-brass-deep transition-colors">
                          {project.title}
                        </h3>
                        <p className="font-body text-sm text-stone mt-1">
                          {project.location} &middot; {project.year}
                        </p>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </AnimatePresence>

        {/* ── Load More ── */}
        {visibleCount < filtered.length && (
          <div className="mt-14 text-center">
            <button
              onClick={() => setVisibleCount((c) => c + 6)}
              className="inline-flex items-center gap-2 px-8 py-3 border border-hairline rounded-full font-body text-sm text-graphite hover:border-brass hover:text-ink transition-colors"
            >
              Load more projects
            </button>
          </div>
        )}
      </section>

      {/* ── CTA ── */}
      <CTABanner />
    </main>
  );
}

/* ── Data ── */

const filters = [
  { label: "All", value: "all" },
  { label: "Kitchens", value: "kitchens" },
  { label: "Bathrooms", value: "bathrooms" },
  { label: "Interior", value: "interior" },
  { label: "Exterior", value: "exterior" },
];

const projects = [
  {
    id: "sterling-kitchen",
    title: "Sterling Kitchen Remodel",
    location: "Sterling, MA",
    year: "2024",
    category: "kitchens",
    before: {
      src: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80",
      alt: "Sterling kitchen before remodel",
      width: 800,
      height: 500,
    },
    after: {
      src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80",
      alt: "Sterling kitchen after remodel",
      width: 800,
      height: 500,
    },
  },
  {
    id: "holden-bathroom",
    title: "Holden Primary Bathroom",
    location: "Holden, MA",
    year: "2024",
    category: "bathrooms",
    before: {
      src: "https://images.unsplash.com/photo-1604014237800-1c9102c219da?w=800&q=80",
      alt: "Holden bathroom before remodel",
      width: 800,
      height: 500,
    },
    after: {
      src: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&q=80",
      alt: "Holden bathroom after remodel",
      width: 800,
      height: 500,
    },
  },
  {
    id: "worcester-kitchen",
    title: "Worcester Open-Concept Kitchen",
    location: "Worcester, MA",
    year: "2023",
    category: "kitchens",
    before: {
      src: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80",
      alt: "Worcester kitchen before remodel",
      width: 800,
      height: 500,
    },
    after: {
      src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
      alt: "Worcester kitchen after remodel",
      width: 800,
      height: 500,
    },
  },
  {
    id: "shrewsbury-interior",
    title: "Shrewsbury Living Room Refresh",
    location: "Shrewsbury, MA",
    year: "2024",
    category: "interior",
    before: {
      src: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80",
      alt: "Shrewsbury living room before renovation",
      width: 800,
      height: 500,
    },
    after: {
      src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
      alt: "Shrewsbury living room after renovation",
      width: 800,
      height: 500,
    },
  },
  {
    id: "leominster-kitchen",
    title: "Leominster Farmhouse Kitchen",
    location: "Leominster, MA",
    year: "2023",
    category: "kitchens",
    before: {
      src: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80",
      alt: "Leominster kitchen before remodel",
      width: 800,
      height: 500,
    },
    after: {
      src: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80",
      alt: "Leominster kitchen after remodel",
      width: 800,
      height: 500,
    },
  },
  {
    id: "princeton-exterior",
    title: "Princeton Exterior Renovation",
    location: "Princeton, MA",
    year: "2024",
    category: "exterior",
    before: {
      src: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80",
      alt: "Princeton home exterior before renovation",
      width: 800,
      height: 500,
    },
    after: {
      src: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80",
      alt: "Princeton home exterior after renovation",
      width: 800,
      height: 500,
    },
  },
  {
    id: "rutland-bathroom",
    title: "Rutland Guest Bathroom",
    location: "Rutland, MA",
    year: "2023",
    category: "bathrooms",
    before: {
      src: "https://images.unsplash.com/photo-1604014237800-1c9102c219da?w=800&q=80",
      alt: "Rutland bathroom before remodel",
      width: 800,
      height: 500,
    },
    after: {
      src: "https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=800&q=80",
      alt: "Rutland bathroom after remodel",
      width: 800,
      height: 500,
    },
  },
  {
    id: "boylston-interior",
    title: "Boylston Whole-Home Interior",
    location: "Boylston, MA",
    year: "2024",
    category: "interior",
    before: {
      src: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80",
      alt: "Boylston interior before renovation",
      width: 800,
      height: 500,
    },
    after: {
      src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
      alt: "Boylston interior after renovation",
      width: 800,
      height: 500,
    },
  },
  {
    id: "west-boylston-kitchen",
    title: "West Boylston Kitchen & Dining",
    location: "West Boylston, MA",
    year: "2023",
    category: "kitchens",
    before: {
      src: "https://images.unsplash.com/photo-1604014237800-1c9102c219da?w=800&q=80",
      alt: "West Boylston kitchen before remodel",
      width: 800,
      height: 500,
    },
    after: {
      src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80",
      alt: "West Boylston kitchen after remodel",
      width: 800,
      height: 500,
    },
  },
];
