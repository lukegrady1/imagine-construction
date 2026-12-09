"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { CTABanner } from "@/components/CTABanner";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { projects } from "@/data/projects";

const filters = [
  { label: "All", value: "all" },
  { label: "Bathrooms", value: "bathrooms" },
  { label: "Interior", value: "interior" },
];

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
          Real remodels by our team across Massachusetts.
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
              const posInRow = i % 5;
              const isLargeCard = posInRow < 2;
              const colSpan = isLargeCard ? "md:col-span-3" : "md:col-span-2";

              return (
                <motion.div
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, delay: (i % 5) * 0.06 }}
                  className={`${colSpan} group`}
                >
                  <Link href={`/portfolio/${project.slug}`} className="block">
                    <div className="rounded-xl overflow-hidden bg-paper border border-hairline">
                      <div className="relative">
                        <BeforeAfterSlider
                          beforeImage={project.before}
                          afterImage={project.after}
                          aspectRatio="1/1"
                        />
                      </div>
                      <div className="p-5">
                        <h3 className="font-display text-lg text-ink group-hover:text-brass-deep transition-colors">
                          {project.title}
                        </h3>
                        <p className="font-body text-sm text-stone mt-1">
                          {project.categoryLabel} &middot; {project.scope}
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
