"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import FadeIn from "@/components/FadeIn";

const steps = [
  {
    num: "01",
    title: "Discover",
    body: "Uncover the brand\u2019s DNA \u2014 the core elements that inform its reason for existence and how it operates. This includes founder interviews, market context, and psychological and sociological frameworks to identify the motivations and insights that make the brand distinct.",
  },
  {
    num: "02",
    title: "Define & Structure",
    body: "Translate the Soulprint into a clear identity, positioning, and strategic structure \u2014 creating the framework that guides decisions and communication.",
  },
  {
    num: "03",
    title: "Express",
    body: "Align expression, communication, and experience with the strategy so the brand shows up consistently and coherently.",
  },
  {
    num: "04",
    title: "Apply",
    body: "Embed the brand into decisions, operations, and execution \u2014 from go-to-market strategy to investor communication and internal alignment.",
  },
];

export default function Process() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section id="process" className="parchment bg-warm-white section-pad">
      <div className="relative z-[2] max-w-[1060px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr] gap-10 md:gap-20">
          {/* Left — heading */}
          <FadeIn>
            <div>
              <div className="text-[0.6rem] font-medium text-rust tracking-[0.22em] uppercase mb-8">
                Process
              </div>
              <h2 className="font-display text-[clamp(2.2rem,3.2vw,2.8rem)] font-semibold text-text-dark leading-[1.2] mb-6 uppercase tracking-[0.06em]">
                The Soulprint Method
              </h2>
              <p className="text-[clamp(1rem,1.15vw,1.06rem)] font-normal leading-[2] text-text-body max-w-[420px]">
                The work follows a clear sequence. Engagements can begin at any
                stage depending on what the business needs.
              </p>
            </div>
          </FadeIn>

          {/* Right — steps */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={{
              visible: { transition: { staggerChildren: 0.1 } },
            }}
          >
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
                }}
                className={`border-t border-text-dark/[0.08] ${
                  i === steps.length - 1 ? "border-b" : ""
                }`}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
                  className="w-full flex items-center gap-5 py-6 text-left cursor-pointer hover:bg-black/[0.02] transition-all duration-200 -mx-3 px-3 rounded-sm"
                >
                  <span className="text-[0.58rem] font-medium text-rust tracking-[0.15em] min-w-[28px]">
                    {step.num}
                  </span>
                  <span className="text-[1.1rem] font-semibold text-text-dark flex-1">
                    {step.title}
                  </span>
                  <span
                    className={`text-rust/45 text-base transition-transform duration-300 ${
                      openIndex === i ? "rotate-180" : ""
                    }`}
                  >
                    &#9662;
                  </span>
                </button>

                <div className={`accordion-body ${openIndex === i ? "open" : ""}`}>
                  <div className="pl-[calc(28px+1.25rem)] max-w-[480px]">
                    <p className="text-[0.94rem] font-normal text-text-body leading-[1.95]">
                      {step.body}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
