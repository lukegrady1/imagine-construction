"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { CTABanner } from "@/components/CTABanner";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const, delay: i * 0.12 },
  }),
};

export default function AboutPage() {
  return (
    <main className="bg-bone text-ink">
      {/* ─── Hero ─── */}
      <section className="px-6 pt-32 pb-20 md:pt-44 md:pb-28">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={fadeUp}
          >
            <SectionEyebrow>About</SectionEyebrow>
          </motion.div>

          <motion.h1
            className="mt-6 max-w-4xl font-display text-display-lg text-ink"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={fadeUp}
            custom={1}
          >
            A small Massachusetts crew with a long memory for detail.
          </motion.h1>

          <motion.div
            className="mt-14 overflow-hidden rounded-2xl"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={fadeUp}
            custom={2}
          >
            <Image
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80"
              alt="Beautiful home exterior showcasing quality craftsmanship"
              width={1600}
              height={900}
              className="h-[28rem] w-full object-cover md:h-[36rem]"
              priority
            />
          </motion.div>
        </div>
      </section>

      {/* ─── The Story ─── */}
      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-prose">
          <motion.div
            className="space-y-6 font-body text-body-lg text-graphite"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={fadeUp}
          >
            <p>
              <span className="italic">Imagine</span> Construction started in{" "}
              <span className="text-ink font-medium">[FOUNDING YEAR]</span> when{" "}
              <span className="text-ink font-medium">[FOUNDER NAME]</span>{" "}
              decided that homeowners in central Massachusetts deserved a
              remodeling crew that actually answered the phone, showed up on
              time, and treated every kitchen and bathroom like it was their own
              home.
            </p>
            <p>
              Before starting the company,{" "}
              <span className="text-ink font-medium">[FOUNDER NAME]</span> spent{" "}
              <span className="text-ink font-medium">[X]</span> years{" "}
              <span className="text-ink font-medium">
                [WORKING IN / LEARNING FROM — e.g., "working alongside his
                father's framing crew" or "apprenticing with a finish
                carpenter"]
              </span>
              . Those years built an instinct for the kind of details most
              people never notice — but always feel. A drawer that glides shut
              with exactly the right resistance. Tile grout lines so even they
              disappear. A countertop seam you have to hunt for.
            </p>
          </motion.div>

          <motion.blockquote
            className="my-14 border-l-2 border-brass pl-8 font-display text-2xl italic leading-relaxed text-ink md:text-3xl"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={fadeUp}
          >
            "We don&rsquo;t rush a project to start the next one. We finish
            this one right — then earn the next one."
          </motion.blockquote>

          <motion.div
            className="space-y-6 font-body text-body-lg text-graphite"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={fadeUp}
          >
            <p>
              Today the crew is still small —{" "}
              <span className="text-ink font-medium">[NUMBER]</span> people —
              and that&rsquo;s by design. Every project gets{" "}
              <span className="text-ink font-medium">[FOUNDER NAME]</span>
              &rsquo;s eyes on it, every week. We take on{" "}
              <span className="text-ink font-medium">[X]</span> projects at a
              time so nothing slips through the cracks, and we stay within a{" "}
              <span className="text-ink font-medium">[X]</span>-mile radius of
              Sterling so we&rsquo;re never more than a quick drive from any
              active job.
            </p>
            <p>
              Our clients tend to find us through their neighbors. That kind of
              word-of-mouth reputation is the only marketing plan we&rsquo;ve
              ever needed — and it&rsquo;s the one we intend to keep.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ─── Values ─── */}
      <section className="bg-paper px-6 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={fadeUp}
          >
            <SectionEyebrow>What We Believe</SectionEyebrow>
          </motion.div>

          <div className="mt-14 grid gap-16 md:grid-cols-3 md:gap-12">
            {[
              {
                title: "Craftsmanship",
                body: "We measure twice, cut once, and check our work like someone's going to live with it — because they are. Every joint, every edge, every finish coat gets the kind of attention that separates a renovation you tolerate from one you love. There are no shortcuts here, only the right way.",
              },
              {
                title: "Integrity",
                body: "Our price is our price. Our timeline is our timeline. If something changes, you'll hear it from us first — not discover it on the invoice. We write fixed-scope contracts, send weekly photo updates, and answer every call. Trust is built in the small moments, and we don't miss them.",
              },
              {
                title: "Local",
                body: "We live where we work. Our kids go to the same schools, we shop at the same stores, and we drive past the homes we've remodeled every day. That proximity keeps us honest and keeps us invested. Your neighborhood is our neighborhood.",
              },
            ].map((value, i) => (
              <motion.div
                key={value.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                variants={fadeUp}
                custom={i}
              >
                <h3 className="font-display text-display-md text-ink">
                  {value.title}
                </h3>
                <p className="mt-4 font-body text-body-base text-graphite leading-relaxed">
                  {value.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Team ─── */}
      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={fadeUp}
          >
            <SectionEyebrow>The Crew</SectionEyebrow>
          </motion.div>

          <motion.div
            className="mt-10 overflow-hidden rounded-2xl"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={fadeUp}
            custom={1}
          >
            <Image
              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=80"
              alt="The Imagine Construction crew on a job site"
              width={1600}
              height={800}
              className="h-[24rem] w-full object-cover md:h-[32rem]"
            />
          </motion.div>

          <motion.p
            className="mt-6 max-w-prose font-body text-body-lg text-graphite"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={fadeUp}
            custom={2}
          >
            A tight-knit team of carpenters, tile setters, and project managers
            who&rsquo;ve worked together long enough to finish each
            other&rsquo;s sentences — and each other&rsquo;s trim work.
          </motion.p>
        </div>
      </section>

      {/* ─── Service Area ─── */}
      <section className="bg-paper px-6 py-20 md:py-28">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={fadeUp}
          >
            <SectionEyebrow>Service Area</SectionEyebrow>
          </motion.div>

          <motion.div
            className="mt-12 flex justify-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={fadeUp}
            custom={1}
          >
            <svg
              viewBox="0 0 600 400"
              className="w-full max-w-xl"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-label="Map of Massachusetts with Sterling highlighted"
            >
              {/* Simplified Massachusetts outline */}
              <path
                d="M45 195 L55 175 L70 168 L95 160 L120 155 L145 148 L170 140 L195 132 L210 130 L235 128 L260 126 L280 125 L310 124 L340 120 L360 115 L380 112 L400 110 L420 108 L440 112 L455 118 L465 130 L475 142 L490 148 L505 140 L515 135 L525 140 L535 150 L540 160 L530 170 L525 180 L535 185 L545 178 L555 172 L565 168 L570 175 L560 185 L548 195 L535 200 L520 205 L510 215 L500 220 L485 218 L475 225 L460 230 L445 235 L430 232 L415 228 L400 232 L385 238 L370 240 L355 238 L340 240 L325 245 L310 248 L295 252 L280 250 L260 248 L240 252 L220 256 L200 258 L180 262 L160 260 L140 258 L120 260 L100 262 L80 258 L65 252 L55 240 L48 225 L42 210 Z"
                className="fill-stone/20 stroke-stone"
                strokeWidth="2"
              />

              {/* Radial gradient for Sterling */}
              <defs>
                <radialGradient id="sterling-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="var(--color-brass)" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="var(--color-brass)" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Glow around Sterling */}
              <circle cx="305" cy="180" r="50" fill="url(#sterling-glow)" />

              {/* Sterling dot */}
              <circle cx="305" cy="180" r="6" className="fill-brass" />

              {/* Label */}
              <text
                x="305"
                y="165"
                textAnchor="middle"
                className="fill-ink font-display text-sm font-medium"
                fontSize="14"
              >
                Sterling
              </text>
            </svg>
          </motion.div>

          <motion.p
            className="mt-8 mx-auto max-w-lg font-body text-body-lg text-graphite"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={fadeUp}
            custom={2}
          >
            Based in Sterling, MA — serving homeowners within a 30-mile radius,
            including Worcester, Leominster, Fitchburg, Holden, Princeton, and
            the surrounding towns of central Massachusetts.
          </motion.p>
        </div>
      </section>

      {/* ─── CTA Banner ─── */}
      <CTABanner />
    </main>
  );
}
