import Link from "next/link";
import Image from "next/image";
import { PhoneLink } from "./PhoneLink";

const sitemapLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Kitchens", href: "/services/kitchens" },
  { label: "Bathrooms", href: "/services/bathrooms" },
  { label: "Remodeling", href: "/services/remodeling" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Process", href: "/process" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="bg-bone border-t border-hairline">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {/* Column 1: Brand */}
          <div>
            <Image
              src="/logo.PNG"
              alt="Imagine Construction"
              width={180}
              height={60}
              className="h-12 w-auto"
            />
            <p className="mt-3 text-stone italic font-display text-lg">
              &ldquo;Imagine the Change. Experience the Difference.&rdquo;
            </p>
            <p className="mt-4 text-graphite text-sm leading-relaxed max-w-xs">
              A small Massachusetts business built on quality, integrity, and the kind of attention to detail you can only get from people who do the work themselves.
            </p>
            <p className="mt-4 text-stone text-sm">
              Serving most of Massachusetts from Sterling, MA
            </p>
          </div>

          {/* Column 2: Sitemap */}
          <div>
            <div className="eyebrow text-stone mb-4">Sitemap</div>
            <div className="grid grid-cols-2 gap-x-8 gap-y-2">
              {sitemapLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-graphite hover:text-brass transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Column 3: Contact */}
          <div>
            <div className="eyebrow text-stone mb-4">Contact</div>
            <PhoneLink className="block font-display text-2xl text-ink hover:text-brass transition-colors">
              (978) 660-3629
            </PhoneLink>
            <a
              href="mailto:imagineconstruction01@gmail.com"
              className="block mt-3 text-sm text-graphite hover:text-brass transition-colors"
            >
              imagineconstruction01@gmail.com
            </a>
            <p className="mt-3 text-sm text-graphite">Sterling, MA</p>

            <div className="flex items-center gap-4 mt-6">
              {/* Facebook */}
              <a
                href="#"
                className="text-stone hover:text-brass transition-colors"
                aria-label="Facebook"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              {/* Google */}
              <a
                href="#"
                className="text-stone hover:text-brass transition-colors"
                aria-label="Google Reviews"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom strip */}
      <div className="border-t border-hairline">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-12 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-stone">
            © {new Date().getFullYear()} Imagine Construction, Inc.
          </p>
          <p className="text-xs text-stone">
            Free in-home consultations available throughout MA
          </p>
        </div>
      </div>
    </footer>
  );
}
