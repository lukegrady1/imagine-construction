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

  const PhoneIcon = (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  );

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 bg-paper transition-shadow duration-300 ${
          scrolled ? "shadow-[0_8px_30px_-12px_rgba(14,42,71,0.25)]" : "shadow-[0_1px_0_0_var(--color-hairline)]"
        }`}
      >
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10 flex items-center justify-between h-24">
          {/* Logo */}
          <Link href="/" className="shrink-0">
            <Image
              src="/logo.PNG"
              alt="Imagine Construction"
              width={2048}
              height={1112}
              className="h-14 lg:h-16 w-auto"
              priority
              unoptimized
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-7 xl:gap-9">
            {navItems.map((item) => (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => item.children && setServicesOpen(true)}
                onMouseLeave={() => item.children && setServicesOpen(false)}
              >
                <Link
                  href={item.href}
                  className={`text-[17px] font-semibold transition-colors py-2 ${
                    isActive(item.href) ? "text-sky-deep" : "text-ink hover:text-sky-deep"
                  }`}
                >
                  {item.label}
                  {item.children && (
                    <svg className="inline ml-1 w-2.5 h-2.5" fill="currentColor" viewBox="0 0 10 10">
                      <path d="M1 3h8L5 8z" />
                    </svg>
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
                        <div className="bg-paper border border-hairline rounded-2xl shadow-[0_20px_50px_-20px_rgba(14,42,71,0.35)] p-3 w-[340px]">
                          {item.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              className="block rounded-xl px-4 py-3 group hover:bg-sky-soft transition-colors"
                            >
                              <div className="font-bold text-ink group-hover:text-sky-deep transition-colors">
                                {child.label}
                              </div>
                              <div className="text-sm text-stone mt-0.5">{child.description}</div>
                            </Link>
                          ))}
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
            <PhoneLink className="hidden xl:flex items-center gap-3 text-ink hover:text-sky-deep transition-colors">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-paper">
                {PhoneIcon}
              </span>
              <span className="text-xl font-bold tracking-tight">(978) 660-3629</span>
            </PhoneLink>
            <Button href="/contact" variant="primary" className="!h-12 !px-7">
              Free Consultation
            </Button>
          </div>

          {/* Mobile: call + hamburger */}
          <div className="lg:hidden flex items-center gap-2">
            <PhoneLink className="flex h-11 w-11 items-center justify-center rounded-full bg-brass text-ink">
              {PhoneIcon}
              <span className="sr-only">Call (978) 660-3629</span>
            </PhoneLink>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 text-ink"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                {mobileOpen ? <path d="M6 6l12 12M6 18L18 6" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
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
            className="fixed inset-0 z-30 bg-paper flex flex-col pt-28 px-6 pb-8 overflow-y-auto"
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
                      isActive(item.href) ? "text-sky-deep" : "text-ink"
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
              <PhoneLink className="block text-center font-display text-2xl text-ink">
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
