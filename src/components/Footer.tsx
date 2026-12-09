import Link from "next/link";
import Image from "next/image";
import { PhoneLink } from "./PhoneLink";
import { Button } from "./Button";

const quickLinks = [
  { label: "About Us", href: "/about" },
  { label: "Our Process", href: "/process" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact", href: "/contact" },
];

const serviceLinks = [
  { label: "Kitchen Remodeling", href: "/services/kitchens" },
  { label: "Bathroom Remodeling", href: "/services/bathrooms" },
  { label: "Interior & Exterior", href: "/services/remodeling" },
  { label: "All Services", href: "/services" },
];

export function Footer() {
  return (
    <footer className="bg-paper">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Image
              src="/logo.PNG"
              alt="Imagine Construction"
              width={2048}
              height={1112}
              className="h-20 w-auto"
            />
            <p className="mt-6 text-graphite leading-relaxed max-w-sm">
              Full-service <strong className="text-ink">kitchen</strong>,{" "}
              <strong className="text-ink">bathroom</strong>, and{" "}
              <strong className="text-ink">home remodeling</strong> by a small
              Massachusetts team that still believes in real craftsmanship.
            </p>
            <p className="mt-4 font-bold text-sky-deep">
              Imagine the Change. Experience the Difference.
            </p>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4">
            <h3 className="text-lg font-bold text-ink">Contact</h3>
            <div className="mt-5 flex flex-wrap items-center gap-5">
              <PhoneLink className="flex items-center gap-3 text-ink hover:text-sky-deep transition-colors">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-paper">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </span>
                <span className="text-xl font-bold tracking-tight">
                  (978) 660-3629
                </span>
              </PhoneLink>
              <Button
                href="/contact"
                variant="primary"
                className="!h-12 !px-6 !text-sm"
              >
                Free Consultation
              </Button>
            </div>
            <p className="mt-6 font-bold text-ink">
              Imagine Construction, Inc.
            </p>
            <a
              href="mailto:imagineconstruction01@gmail.com"
              className="mt-2 block text-graphite hover:text-sky-deep transition-colors"
            >
              imagineconstruction01@gmail.com
            </a>
            <p className="mt-2 text-graphite">
              Sterling, MA &middot; Serving most of Massachusetts
            </p>
          </div>

          {/* Links: Services and Quick Links sit side by side at every size */}
          <div className="md:col-span-2 lg:col-span-4 grid grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-bold text-ink">Services</h3>
              <ul className="mt-5 space-y-3">
                {serviceLinks.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-graphite hover:text-sky-deep transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-bold text-ink">Quick Links</h3>
              <ul className="mt-5 space-y-3">
                {quickLinks.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-graphite hover:text-sky-deep transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-hairline">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-sm text-stone">
            &copy; {new Date().getFullYear()} Imagine Construction, Inc. All
            rights reserved.
          </p>
          <p className="text-sm text-stone">
            Free in-home consultations throughout Massachusetts
          </p>
        </div>
      </div>
    </footer>
  );
}
