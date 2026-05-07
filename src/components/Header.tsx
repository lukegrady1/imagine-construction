"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "./Button";
import { PhoneLink } from "./PhoneLink";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Kitchens", href: "/services/kitchens", description: "Custom kitchen design and full remodels" },
      { label: "Bathrooms", href: "/services/bathrooms", description: "Bathroom renovations from layout to tile" },
      { label: "Interior & Exterior", href: "/services/remodeling", description: "Additions, basements, decks, siding & more" },
    ],
  },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Process", href: "/process" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const isHome = pathname === "/";
  const solid = scrolled || !isHome;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          solid
            ? "bg-bone/95 backdrop-blur-sm shadow-[0_1px_0_0_var(--color-hairline)]"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12 flex items-center justify-between h-24">
          {/* Logo */}
          <Link href="/" className="shrink-0">
            <Image
              src="/logo.PNG"
              alt="Imagine Construction"
              width={360}
              height={120}
              className="h-20 w-auto transition-all duration-300 drop-shadow-[0_1px_2px_rgba(0,0,0,0.3)]"
              priority
              unoptimized
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => item.children && setServicesOpen(true)}
                onMouseLeave={() => item.children && setServicesOpen(false)}
              >
                <Link
                  href={item.href}
                  className={`text-base font-medium transition-colors relative py-2 ${
                    solid ? "text-ink hover:text-brass" : "text-bone/90 hover:text-bone"
                  } ${isActive(item.href) ? "" : ""}`}
                >
                  {item.label}
                  {item.children && (
                    <svg className="inline ml-1 w-3 h-3" fill="none" viewBox="0 0 12 12" stroke="currentColor" strokeWidth={2}>
                      <path d="M3 5l3 3 3-3" />
                    </svg>
                  )}
                  {isActive(item.href) && (
                    <span className="absolute -bottom-1 left-0 right-0 h-[1px] bg-brass" />
                  )}
                </Link>

                {/* Services dropdown */}
                {item.children && (
                  <AnimatePresence>
                    {servicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-1/2 -translate-x-1/2 pt-4"
                      >
                        <div className="bg-bone border border-hairline rounded-[2px] shadow-lg p-6 w-[400px]">
                          <div className="space-y-4">
                            {item.children.map((child) => (
                              <Link
                                key={child.href}
                                href={child.href}
                                className="block group"
                              >
                                <div className="font-medium text-ink group-hover:text-brass transition-colors">
                                  {child.label}
                                </div>
                                <div className="text-sm text-stone mt-0.5">
                                  {child.description}
                                </div>
                              </Link>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
          </nav>

          {/* Desktop right side */}
          <div className="hidden lg:flex items-center gap-6">
            <PhoneLink className={`text-sm font-medium flex items-center gap-1.5 transition-colors ${
              solid ? "text-graphite hover:text-ink" : "text-bone/80 hover:text-bone"
            }`}>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              (978) 660-3629
            </PhoneLink>
            <Button href="/contact" variant="primary" className="!h-10 !px-5 !text-sm">
              Book Consultation →
            </Button>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`lg:hidden p-2 ${solid ? "text-ink" : "text-bone"}`}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {mobileOpen ? (
                <path d="M6 6l12 12M6 18L18 6" />
              ) : (
                <path d="M4 8h16M4 16h16" />
              )}
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-30 bg-bone flex flex-col pt-24 px-6 pb-8"
          >
            <nav className="flex flex-col gap-2 flex-1">
              {navItems.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                >
                  <Link
                    href={item.href}
                    className={`block font-display text-3xl py-2 ${
                      isActive(item.href) ? "text-brass" : "text-ink"
                    }`}
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <div className="ml-4 mt-1 space-y-1 mb-2">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block text-lg text-graphite py-1"
                          onClick={() => setMobileOpen(false)}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </nav>

            <div className="space-y-4">
              <PhoneLink className="block font-display text-2xl text-ink">
                (978) 660-3629
              </PhoneLink>
              <Button href="/contact" variant="primary" fullWidth>
                Book a Free Consultation →
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
