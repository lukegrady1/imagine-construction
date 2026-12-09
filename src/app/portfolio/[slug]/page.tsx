import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { CTABanner } from "@/components/CTABanner";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { projects, getProject } from "@/data/projects";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.title} | Imagine Construction`,
    description: project.brief.slice(0, 155),
  };
}

export default async function ProjectDetailPage({ params }: { params: Params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const others = projects.filter((p) => p.slug !== project.slug).slice(0, 3);
  const square = project.before.width / project.before.height > 0.9;

  return (
    <main className="bg-bone">
      {/* ── Hero ── */}
      <section className="pt-36 pb-16 md:pt-44 md:pb-20">
        <div className="max-w-5xl mx-auto px-6 text-center mb-10">
          <SectionEyebrow center>
            {project.categoryLabel} &middot; {project.scope}
          </SectionEyebrow>
          <h1 className="font-display text-4xl md:text-6xl text-ink mt-4 leading-tight">{project.title}</h1>
        </div>
        <div className="mx-auto max-w-[620px] px-6">
          <div className="rounded-2xl overflow-hidden border border-hairline">
            <BeforeAfterSlider
              beforeImage={project.before}
              afterImage={project.after}
              aspectRatio={square ? "1/1" : "3/4"}
              priority
            />
          </div>
        </div>
      </section>

      {/* ── The Project ── */}
      <section className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
        <div>
          <h2 className="font-display text-2xl text-ink mb-8">The Project</h2>
          <dl className="space-y-5 border-t border-hairline pt-6">
            {[
              ["Type", project.categoryLabel],
              ["Scope", project.scope],
              ["Location", project.location],
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between border-b border-hairline pb-5">
                <dt className="font-body text-sm text-stone uppercase tracking-wider">{label}</dt>
                <dd className="font-body text-sm text-ink text-right max-w-[60%]">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="flex items-center">
          <p className="font-body text-graphite text-lg leading-relaxed">{project.brief}</p>
        </div>
      </section>

      {/* ── Gallery ── */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {project.gallery.map((img) => (
            <div
              key={img.src}
              className="relative aspect-[3/4] rounded-xl overflow-hidden border border-hairline bg-paper"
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

      {/* ── More Projects ── */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <h2 className="font-display text-2xl text-ink mb-10 text-center">More projects</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {others.map((p) => (
            <Link key={p.slug} href={`/portfolio/${p.slug}`} className="group block">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-hairline">
                <Image
                  src={p.after.src}
                  alt={p.after.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, 33vw"
                />
              </div>
              <h3 className="font-display text-base text-ink mt-3 group-hover:text-sky-deep transition-colors">
                {p.title}
              </h3>
            </Link>
          ))}
        </div>
      </section>

      <CTABanner />
    </main>
  );
}
