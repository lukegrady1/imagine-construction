import Image from "next/image";
import { Button } from "./Button";

interface CTABannerProps {
  headline?: React.ReactNode;
  subhead?: string;
}

const points = [
  "Free in-home consultation",
  "Fixed scope, fixed price",
  "MA-licensed & fully insured",
  "Small local team from Sterling, MA",
];

export function CTABanner({ headline, subhead }: CTABannerProps) {
  return (
    <section className="on-dark bg-ink text-paper">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Left: trust points */}
        <div className="flex items-center px-6 py-16 lg:py-24 lg:pl-[max(2.5rem,calc((100vw-1320px)/2+2.5rem))] lg:pr-16">
          <div>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl leading-[1.08]">
              Why homeowners choose <em>Imagine</em>
            </h2>
            <ul className="mt-10 space-y-6">
              {points.map((p) => (
                <li key={p} className="flex items-center gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-sky text-sky">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <span className="text-xl md:text-2xl font-bold tracking-tight">{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right: photo with CTA */}
        <div className="relative flex items-center justify-center px-6 py-20 lg:py-24 lg:px-16 min-h-[460px]">
          <Image
            src="/photos/bath-marble-shower.jpg"
            alt=""
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-ink/80" />
          <div className="relative text-center max-w-xl">
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl leading-[1.08]">
              {headline || <>Request your free consultation today</>}
            </h2>
            <p className="mt-6 text-lg text-paper/85 leading-relaxed">
              {subhead ||
                "Tell us what you’re imagining. We’ll come out, measure, and give you an honest, fixed-price plan — no pressure, no sales pitch."}
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-5">
              <Button href="tel:9786603629" variant="primary">
                Call Now (978) 660-3629
              </Button>
              <Button href="/contact" variant="link" className="!text-paper font-bold">
                Book online &rarr;
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
