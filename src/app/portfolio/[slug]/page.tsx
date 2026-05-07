import Image from "next/image";
import Link from "next/link";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { CTABanner } from "@/components/CTABanner";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";

export const metadata = {
  title: "Project Detail | Imagine Construction",
  description:
    "See the full case study of this kitchen or bathroom remodel by Imagine Construction.",
};

/* ── Static params ── */

const projectSlugs = [
  "sterling-kitchen",
  "holden-bathroom",
  "worcester-kitchen",
];

export function generateStaticParams() {
  return projectSlugs.map((slug) => ({ slug }));
}

/* ── Hard-coded project data ── */

const project = {
  slug: "sterling-kitchen",
  title: "Sterling Kitchen Remodel",
  location: "Sterling, MA",
  year: "2024",
  scope: "Full Kitchen Remodel",
  duration: "8 weeks",
  materials: "Custom cabinetry, quartz countertops, white oak flooring",
  sqft: "320 sq ft",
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
  brief:
    "The homeowners wanted to open up a cramped, dated kitchen into a light-filled space for cooking and entertaining. We removed a non-load-bearing wall, relocated plumbing for a larger island, and brought in custom shaker cabinetry with brass hardware. The result is a kitchen that feels twice the size while honoring the home's 1920s character.",
  quote:
    "We still can't believe this is our kitchen. The team at Imagine treated our home like it was their own.",
  quoteAuthor: "Sarah & Mark T.",
  gallery: [
    {
      src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80",
      alt: "Finished kitchen island with pendant lighting",
    },
    {
      src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
      alt: "Custom cabinetry and quartz countertops",
    },
    {
      src: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80",
      alt: "Kitchen dining area after remodel",
    },
    {
      src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
      alt: "Open-concept kitchen and living area",
    },
    {
      src: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80",
      alt: "Original kitchen before renovation",
    },
    {
      src: "https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=800&q=80",
      alt: "Adjacent powder room renovation",
    },
  ],
  adjacent: [
    {
      slug: "holden-bathroom",
      title: "Holden Primary Bathroom",
      thumbnail:
        "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&q=80",
    },
    {
      slug: "worcester-kitchen",
      title: "Worcester Open-Concept Kitchen",
      thumbnail:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    },
    {
      slug: "leominster-kitchen",
      title: "Leominster Farmhouse Kitchen",
      thumbnail:
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80",
    },
  ],
};

/* ── Page ── */

export default function ProjectDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  return (
    <main className="bg-bone">
      {/* ── Hero ── */}
      <section className="pt-36 pb-16 md:pt-44 md:pb-20">
        <div className="max-w-5xl mx-auto px-6 text-center mb-10">
          <SectionEyebrow>
            {project.location} &middot; {project.year} &middot; {project.scope}
          </SectionEyebrow>
          <h1 className="font-display text-4xl md:text-6xl text-ink mt-4 leading-tight">
            {project.title}
          </h1>
        </div>
        <div className="max-w-6xl mx-auto px-6">
          <div className="rounded-2xl overflow-hidden border border-hairline">
            <div className="relative aspect-[16/9]">
              <BeforeAfterSlider
                beforeImage={project.before}
                afterImage={project.after}
                aspectRatio="16/9"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── The Brief ── */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
        {/* Left: Metadata */}
        <div>
          <h2 className="font-display text-2xl text-ink mb-8">The Brief</h2>
          <dl className="space-y-5 border-t border-hairline pt-6">
            {[
              ["Scope", project.scope],
              ["Duration", project.duration],
              ["Materials", project.materials],
              ["Area", project.sqft],
            ].map(([label, value]) => (
              <div
                key={label}
                className="flex justify-between border-b border-hairline pb-5"
              >
                <dt className="font-body text-sm text-stone uppercase tracking-wider">
                  {label}
                </dt>
                <dd className="font-body text-sm text-ink text-right max-w-[60%]">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right: Prose */}
        <div className="flex items-center">
          <p className="font-body text-graphite text-lg leading-relaxed">
            {project.brief}
          </p>
        </div>
      </section>

      {/* ── Detail Gallery ── */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {project.gallery.map((img, i) => (
            <div
              key={i}
              className="relative aspect-[4/3] rounded-xl overflow-hidden border border-hairline"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            </div>
          ))}
        </div>
      </section>

      {/* ── Client Quote ── */}
      <section className="max-w-3xl mx-auto px-6 py-20 text-center">
        <blockquote>
          <p className="font-display italic text-2xl md:text-3xl text-ink leading-snug">
            &ldquo;{project.quote}&rdquo;
          </p>
          <cite className="block mt-6 font-body text-stone text-sm not-italic">
            &mdash; {project.quoteAuthor}
          </cite>
        </blockquote>
      </section>

      {/* ── Adjacent Projects ── */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <h2 className="font-display text-2xl text-ink mb-10 text-center">
          More projects
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {project.adjacent.map((adj) => (
            <Link
              key={adj.slug}
              href={`/portfolio/${adj.slug}`}
              className="group block"
            >
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-hairline">
                <Image
                  src={adj.thumbnail}
                  alt={adj.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, 33vw"
                />
              </div>
              <h3 className="font-display text-base text-ink mt-3 group-hover:text-brass-deep transition-colors">
                {adj.title}
              </h3>
            </Link>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <CTABanner />
    </main>
  );
}
