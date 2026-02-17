"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import FadeIn from "@/components/FadeIn";

const services = [
  {
    num: "01",
    title: "Identity Development",
    desc: "Identify and develop the building blocks of the brand \u2014 uncovering the DNA and Soulprint that make it unique and reveal the why behind the why.",
    primary: true,
    includes: [
      "Identity discovery and clarification",
      "Positioning and differentiation",
      "Value proposition development",
    ],
    impact: [
      "Lower customer acquisition costs (CAC)",
      "Faster product\u2013market alignment",
      "Stronger differentiation in competitive markets",
      "More efficient go-to-market execution",
    ],
  },
  {
    num: "02",
    title: "Brand Architecture",
    desc: "Create the blueprint that translates brand identity into positioning, principles, and strategic structure \u2014 aligning the brand\u2019s DNA with the market so it remains consistent and resonant.",
    includes: [
      "Brand guides and brand books",
      "Brand narrative framework",
      "Messaging architecture",
      "Voice and tone guidance",
      "Story and communication frameworks",
    ],
    impact: [
      "Stronger engagement",
      "More effective marketing campaigns",
      "Clearer value proposition communication",
      "Faster A/B testing cycles",
    ],
  },
  {
    num: "03",
    title: "Expression & Application",
    desc: "Bring the brand\u2019s DNA to life in how it looks, sounds, relates, and shows up in the world.",
    includes: [
      "Brand identity and visual system direction",
      "Go-to-market strategy alignment",
      "Creative briefs",
      "Touchpoint audit and calibration",
      "Marketing collateral guidance",
    ],
    impact: [
      "Higher brand recognition",
      "More consistent customer experience",
      "Improved trust and perceived credibility",
      "Stronger retention and loyalty",
      "Increased marketing efficiency",
    ],
  },
  {
    num: "04",
    title: "Strategic Advisory",
    desc: "Help founders and teams execute on their brand promise while making strategic decisions that drive market traction, revenue growth, and capital raises.",
    includes: [
      "Market research and competitive intelligence",
      "Market expansion strategy",
      "Segmentation and positioning refinement",
      "Pitch deck review and development",
      "Brand audits",
    ],
    impact: [
      "Stronger investor storytelling and fundraising readiness",
      "Clearer positioning during growth and market expansion",
      "More confident go-to-market decisions",
      "Increased credibility with investors, partners, and customers",
    ],
  },
];

export default function TheWork() {
  const [openCard, setOpenCard] = useState<number | null>(null);

  return (
    <section id="work" className="navy-gradient section-pad text-white border-t border-white/[0.05]">
      <div className="relative max-w-[1060px] mx-auto">
        <FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr] gap-8 md:gap-20 mb-20">
            <div>
              <div className="text-[0.6rem] font-medium text-gold/60 tracking-[0.25em] uppercase mb-8">
                Services
              </div>
              <h2 className="font-display text-[clamp(2.6rem,3.8vw,3.4rem)] font-semibold leading-[1.15] uppercase tracking-[0.06em]">
                The Work
              </h2>
            </div>
            <div className="md:pt-14">
              <p className="text-[clamp(1.02rem,1.2vw,1.14rem)] font-normal leading-[2.1] text-white/70">
                bl<span className="text-rust">ā</span>kney works with founders
                and growing companies to uncover and structure the elements that
                make their brand original — then translates them into identity,
                positioning, and strategy that drives differentiation, resonance,
                and sustainable growth.
              </p>
            </div>
          </div>
        </FadeIn>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={{
            visible: { transition: { staggerChildren: 0.12 } },
          }}
          className="grid grid-cols-1 md:grid-cols-2 gap-[2.25rem]"
        >
          {services.map((s, i) => (
            <motion.div
              key={s.num}
              variants={{
                hidden: { opacity: 0, y: 24 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
              }}
              onClick={() => setOpenCard(openCard === i ? null : i)}
              className={`cursor-pointer border transition-all duration-300 p-[1.75rem_1.5rem] md:p-[2.25rem_2.5rem] shadow-[0_10px_30px_rgba(0,0,0,0.06)] ${
                s.primary
                  ? "bg-white/[0.035] border-white/[0.09] hover:border-white/[0.15]"
                  : "bg-white/[0.02] border-white/[0.06] hover:border-white/[0.12] hover:bg-white/[0.035]"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="text-[0.6rem] font-medium text-rust tracking-[0.18em] uppercase mb-3">
                    {s.num}
                  </div>
                  <h3 className="text-[1.15rem] font-semibold text-white/90 mb-3">
                    {s.title}
                  </h3>
                  <p className="text-[0.94rem] font-normal text-white/70 leading-[1.85]">
                    {s.desc}
                  </p>
                </div>
                <span
                  className={`text-rust/50 text-base shrink-0 mt-1 transition-transform duration-300 ${
                    openCard === i ? "rotate-180 opacity-80" : ""
                  }`}
                >
                  &#9662;
                </span>
              </div>

              <div className={`card-expand ${openCard === i ? "open" : ""}`}>
                <div className="pt-5 border-t border-white/[0.05]">
                  <ul className="mb-7">
                    {s.includes.map((item) => (
                      <li
                        key={item}
                        className="text-[0.78rem] font-normal text-white/[0.62] py-[0.32rem] pl-4 relative before:content-[''] before:absolute before:left-0 before:top-[0.68rem] before:w-1 before:h-1 before:rounded-full before:bg-rust/50"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>

                  <hr className="border-white/[0.04] mb-4" />

                  <div className="text-[0.55rem] font-medium text-[rgba(127,169,200,0.55)] tracking-[0.15em] uppercase mb-2">
                    Business Impact
                  </div>
                  <ul>
                    {s.impact.map((item) => (
                      <li
                        key={item}
                        className="text-[0.72rem] font-normal text-white/[0.32] py-[0.32rem] pl-4 relative before:content-[''] before:absolute before:left-0 before:top-[0.58rem] before:w-1 before:h-1 before:rounded-full before:bg-[rgba(127,169,200,0.4)]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
