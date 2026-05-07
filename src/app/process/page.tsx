"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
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

const steps = [
  {
    number: "01",
    name: "Consultation",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    imageAlt: "Homeowner and contractor discussing plans at a kitchen table",
    paragraphs: [
      "Everything starts with a conversation. We come to you — no office visit, no sales pitch. Just a 60- to 90-minute walkthrough of the space you want to change, a lot of listening, and a few honest answers about what's realistic for your budget and timeline.",
      "This meeting is free, no strings attached. If we're the right fit, we'll schedule a design session. If not, we'll tell you that too — and point you toward someone who can help.",
      "Bring your Pinterest boards, your magazine tear-outs, your blurry phone photos from that hotel bathroom you loved. All of it helps us understand what you're after.",
    ],
    youDo: [
      "Show us the space and share your wish list",
      "Tell us your budget range (we'll be honest about what it buys)",
      "Ask every question you have — there are no dumb ones",
    ],
    weDo: [
      "Listen, measure, and take notes",
      "Flag anything structural or code-related early",
      "Follow up within 48 hours with a written summary",
    ],
  },
  {
    number: "02",
    name: "Design",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
    imageAlt: "Architectural plans and material samples spread on a table",
    paragraphs: [
      "This is where your ideas start becoming a plan. We take precise measurements, explore layout options, and bring material samples directly to your home so you can see how that tile or countertop actually looks in your light, in your space.",
      "We don't farm design out. The same person who will manage your build is the one refining your layout — so nothing gets lost in translation between the drawing and the job site.",
    ],
    youDo: [
      "Review layout options and pick your favorites",
      "Visit our supplier showrooms (we'll schedule it for you)",
      "Finalize material and fixture selections",
    ],
    weDo: [
      "Create detailed layout drawings",
      "Bring samples to your home for comparison",
      "Coordinate with plumbing and electrical if needed",
    ],
  },
  {
    number: "03",
    name: "Proposal",
    image:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80",
    imageAlt: "Contract documents and a pen on a clean desk",
    paragraphs: [
      "No surprises. You'll receive a written proposal with a fixed scope and a fixed price. Every line item is spelled out — labor, materials, permits, disposal. If it's not in the contract, you won't be billed for it.",
      "We build in a contingency allowance for the unknowns that hide behind old walls (they always do), and we'll explain exactly how that works before you sign anything.",
      "Take your time reviewing it. Show it to your spouse, your neighbor, your uncle who \"knows a guy.\" We're confident it'll hold up.",
    ],
    youDo: [
      "Review the proposal at your own pace",
      "Ask for clarification on any line item",
      "Sign when you're ready — no pressure timeline",
    ],
    weDo: [
      "Deliver a detailed, itemized written proposal",
      "Explain contingency and change-order policies",
      "Pull all required permits before breaking ground",
    ],
  },
  {
    number: "04",
    name: "Build",
    image:
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&q=80",
    imageAlt: "Skilled carpenter installing custom cabinetry",
    paragraphs: [
      "This is what we're here for. From demo day to the final coat of paint, our crew is on site doing the work — not subbing it out to strangers. You'll know every face on the job.",
      "We clean up at the end of every single day. Your home is still your home, and we treat it that way. Dust barriers go up before demo starts, drop cloths stay down, and the dumpster stays organized.",
      "Every Friday you'll get a photo update and a quick note about what happened that week and what's coming next. No wondering, no chasing us down.",
    ],
    youDo: [
      "Live your life — we handle the chaos",
      "Check the weekly photo updates we send",
      "Flag anything that feels off, any time",
    ],
    weDo: [
      "Execute the build with our own crew",
      "Clean the site every day, no exceptions",
      "Send weekly photo updates and progress notes",
    ],
  },
  {
    number: "05",
    name: "Walkthrough",
    image:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80",
    imageAlt: "Beautifully finished modern bathroom renovation",
    paragraphs: [
      "When the work is done, we walk every inch of it with you. Bring your reading glasses and your pickiest eye — we want you to find anything that isn't perfect, because we want to fix it before we call it finished.",
      "Every item goes on a written punch list. We complete it, you re-inspect, and only then do we consider the project closed. After that, we check back in at 30 days and again at 90 days to make sure everything is holding up the way it should.",
    ],
    youDo: [
      "Walk the finished space with us, inch by inch",
      "Point out anything — no detail is too small",
      "Enjoy your new space",
    ],
    weDo: [
      "Complete every item on the punch list",
      "Provide warranty documentation for all work",
      "Follow up at 30 and 90 days — no charge, no pitch",
    ],
  },
];

const faqs = [
  {
    q: "How long does a typical kitchen remodel take?",
    a: "Most full kitchen remodels run 8 to 12 weeks from demo to completion. The timeline depends on the scope of work, material lead times, and whether structural or plumbing changes are involved. We'll give you a specific timeline in your proposal and keep you updated weekly.",
  },
  {
    q: "How long does a bathroom remodel take?",
    a: "A full bathroom remodel typically takes 4 to 6 weeks. Smaller powder room updates can be done in 2 to 3 weeks. As with kitchens, we'll lock in a timeline before we start and stick to it.",
  },
  {
    q: "Do you handle permits?",
    a: "Yes — we pull all required permits and schedule all inspections. It's part of the job and it's included in your proposal. You shouldn't have to visit town hall for your own renovation.",
  },
  {
    q: "Can I live in my home during the remodel?",
    a: "In most cases, yes. We set up dust barriers, maintain a clean site daily, and plan the work to minimize disruption. For kitchen remodels, we'll help you set up a temporary kitchen station. We'll talk through logistics during the consultation so there are no surprises.",
  },
  {
    q: "What if we find something unexpected behind the walls?",
    a: "It happens — especially in older Massachusetts homes. That's why we include a contingency allowance in every proposal. If we find something, we'll stop, show you, explain your options, and get your written approval before any additional work begins. No surprise invoices.",
  },
  {
    q: "Do you offer financing?",
    a: "We don't offer financing directly, but we can connect you with local lenders who specialize in home improvement loans. We're also happy to structure a payment schedule that works with your budget — typically a deposit, a midpoint payment, and a final payment upon completion.",
  },
  {
    q: "What areas do you serve?",
    a: "We're based in Sterling, MA, and serve homeowners within a 30-mile radius. That includes Worcester, Leominster, Fitchburg, Holden, Princeton, Rutland, Paxton, West Boylston, and most of central Massachusetts.",
  },
  {
    q: "What warranty do you provide?",
    a: "We provide a written workmanship warranty on all labor. Manufacturers' warranties cover fixtures, appliances, and materials. We'll give you all documentation at the final walkthrough, and our 30- and 90-day follow-ups ensure everything is performing as expected.",
  },
];

function FAQItem({ faq, index }: { faq: (typeof faqs)[0]; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      className="border-b border-hairline"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      variants={fadeUp}
      custom={index * 0.5}
    >
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between gap-4 py-6 text-left"
        aria-expanded={open}
      >
        <span className="font-display text-lg text-ink md:text-xl">
          {faq.q}
        </span>
        <span
          className="flex h-8 w-8 shrink-0 items-center justify-center text-brass transition-transform duration-300"
          style={{ transform: open ? "rotate(45deg)" : "rotate(0deg)" }}
          aria-hidden="true"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <line x1="10" y1="4" x2="10" y2="16" />
            <line x1="4" y1="10" x2="16" y2="10" />
          </svg>
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-6 pr-12 font-body text-body-base text-graphite leading-relaxed">
              {faq.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function ProcessPage() {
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
            <SectionEyebrow>Process</SectionEyebrow>
          </motion.div>

          <motion.h1
            className="mt-6 max-w-4xl font-display text-display-lg text-ink"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={fadeUp}
            custom={1}
          >
            What happens between &ldquo;let&rsquo;s talk&rdquo; and
            &ldquo;welcome home.&rdquo;
          </motion.h1>
        </div>
      </section>

      {/* ─── Five Steps ─── */}
      <section className="px-6 pb-20 md:pb-28">
        <div className="mx-auto max-w-6xl space-y-28 md:space-y-36">
          {steps.map((step, i) => {
            const isEven = i % 2 === 0;
            return (
              <div
                key={step.number}
                className={`flex flex-col gap-12 md:flex-row md:items-start md:gap-16 ${
                  isEven ? "" : "md:flex-row-reverse"
                }`}
              >
                {/* Text column */}
                <div className="flex-1">
                  <motion.span
                    className="block font-display text-brass leading-none"
                    style={{ fontSize: "120px" }}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-60px" }}
                    variants={fadeUp}
                  >
                    {step.number}
                  </motion.span>

                  <motion.h2
                    className="mt-2 font-display text-display-md text-ink"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-60px" }}
                    variants={fadeUp}
                    custom={1}
                  >
                    {step.name}
                  </motion.h2>

                  <motion.div
                    className="mt-6 space-y-4 font-body text-body-base text-graphite leading-relaxed"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-60px" }}
                    variants={fadeUp}
                    custom={2}
                  >
                    {step.paragraphs.map((p, j) => (
                      <p key={j}>{p}</p>
                    ))}
                  </motion.div>

                  {/* Mini lists */}
                  <motion.div
                    className="mt-8 grid gap-8 sm:grid-cols-2"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-60px" }}
                    variants={fadeUp}
                    custom={3}
                  >
                    <div>
                      <h3 className="font-display text-sm font-semibold uppercase tracking-widest text-brass">
                        What you&rsquo;ll do
                      </h3>
                      <ul className="mt-3 space-y-2">
                        {step.youDo.map((item, j) => (
                          <li
                            key={j}
                            className="flex items-start gap-2 font-body text-body-sm text-graphite"
                          >
                            <span className="mt-1.5 block h-1.5 w-1.5 shrink-0 rounded-full bg-brass" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-display text-sm font-semibold uppercase tracking-widest text-brass">
                        What we&rsquo;ll do
                      </h3>
                      <ul className="mt-3 space-y-2">
                        {step.weDo.map((item, j) => (
                          <li
                            key={j}
                            className="flex items-start gap-2 font-body text-body-sm text-graphite"
                          >
                            <span className="mt-1.5 block h-1.5 w-1.5 shrink-0 rounded-full bg-brass" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                </div>

                {/* Image column */}
                <motion.div
                  className="flex-1"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-60px" }}
                  variants={fadeUp}
                  custom={1}
                >
                  <div className="overflow-hidden rounded-2xl">
                    <Image
                      src={step.image}
                      alt={step.imageAlt}
                      width={800}
                      height={600}
                      className="h-[20rem] w-full object-cover md:h-[28rem]"
                    />
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ─── FAQ Accordion ─── */}
      <section className="bg-paper px-6 py-20 md:py-28">
        <div className="mx-auto max-w-3xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={fadeUp}
          >
            <SectionEyebrow>Common Questions</SectionEyebrow>
          </motion.div>

          <motion.h2
            className="mt-6 font-display text-display-md text-ink"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={fadeUp}
            custom={1}
          >
            Everything you were going to ask.
          </motion.h2>

          <div className="mt-12 border-t border-hairline">
            {faqs.map((faq, i) => (
              <FAQItem key={i} faq={faq} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA Banner ─── */}
      <CTABanner />
    </main>
  );
}
