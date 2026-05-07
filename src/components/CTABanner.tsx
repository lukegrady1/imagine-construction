import { Button } from "./Button";
import { SectionEyebrow } from "./SectionEyebrow";

interface CTABannerProps {
  headline?: React.ReactNode;
  subhead?: string;
}

export function CTABanner({
  headline,
  subhead,
}: CTABannerProps) {
  return (
    <section className="bg-ink py-section-y-sm lg:py-section-y">
      <div className="mx-auto max-w-frame px-gutter lg:px-gutter-lg text-center">
        <h2 className="font-display text-bone text-4xl md:text-5xl lg:text-6xl leading-tight">
          {headline || (
            <>
              Ready to <em className="italic">imagine</em> the change?
            </>
          )}
        </h2>
        <p className="mt-6 text-stone text-lg lg:text-xl max-w-prose mx-auto">
          {subhead ||
            "Free in-home consultations throughout Massachusetts. No pressure, no sales pitch \u2014 just a conversation about what you want and what it\u2019ll take."}
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button href="/contact" variant="primary">
            Book a Free Consultation \u2192
          </Button>
          <Button href="tel:9786603629" variant="secondary" className="border-bone/30 text-bone hover:bg-bone hover:text-ink">
            <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            Call (978) 660-3629
          </Button>
        </div>
      </div>
    </section>
  );
}
