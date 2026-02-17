"use client";

import { motion } from "framer-motion";
import FadeIn from "@/components/FadeIn";

const brandShapes = [
  "what gets built",
  "how teams operate",
  "who you serve",
  "how you compete",
  "what customers trust",
  "how growth happens",
];

export default function Philosophy() {
  return (
    <section id="philosophy" className="navy-gradient section-pad text-white border-t border-white/[0.05]">
      <div className="relative max-w-[1060px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr] gap-10 md:gap-20">
          {/* Left — statement + DNA motif */}
          <FadeIn>
            <div className="md:sticky md:top-32">
              <div className="text-[0.6rem] font-medium text-gold/60 tracking-[0.25em] uppercase mb-8">
                Philosophy
              </div>
              <h2 className="font-display text-[clamp(2.6rem,3.8vw,3.4rem)] font-semibold leading-[1.15] uppercase tracking-[0.06em]">
                Our Philosophy
              </h2>
            </div>
          </FadeIn>

          {/* Right — body */}
          <FadeIn delay={0.12}>
            <div className="md:pt-14">
              <p className="text-[clamp(1.02rem,1.2vw,1.14rem)] font-normal leading-[2.1] text-white/70 mb-10">
                Brand strategy is not about logos, colors, or campaigns. It is the
                DNA of a business — the foundation that determines how a
                company makes decisions, builds products, communicates value, and
                grows.
              </p>

              <p className="text-[0.62rem] font-medium text-gold/60 tracking-[0.2em] uppercase mb-5">
                Brand Shapes
              </p>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                variants={{
                  visible: { transition: { staggerChildren: 0.08 } },
                }}
                className="flex flex-wrap gap-2.5 mb-10"
              >
                {brandShapes.map((item) => (
                  <motion.span
                    key={item}
                    variants={{
                      hidden: { opacity: 0, y: 12 },
                      visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
                    }}
                    className="text-[0.78rem] font-normal text-white/65 px-4 py-2.5 border border-white/10 hover:border-white/[0.22] transition-colors duration-200"
                  >
                    {item}
                  </motion.span>
                ))}
              </motion.div>

              <p className="font-display text-[clamp(1.08rem,1.25vw,1.18rem)] italic text-gold leading-[1.8]">
                At bl<span className="text-rust">ā</span>kney, we treat brand as the
                DNA of the business — not the surface.
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
