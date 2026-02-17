"use client";

import FadeIn from "@/components/FadeIn";

export default function Soulprint() {
  return (
    <section className="navy-gradient py-[clamp(7rem,14vw,11rem)] px-8 border-t border-white/[0.05]">
      <div className="relative z-[2] max-w-[860px] mx-auto">
        <FadeIn>
          <div className="text-[0.6rem] font-medium text-gold/60 tracking-[0.25em] uppercase text-center mb-10">
            The Concept
          </div>
          <h2 className="font-display text-[clamp(2.6rem,4vw,3.6rem)] font-bold text-white/90 text-center leading-[1.1] mb-10 uppercase tracking-[0.08em]">
            Soulprints
          </h2>
        </FadeIn>

        <FadeIn delay={0.15}>
          <p className="text-[clamp(1.12rem,1.5vw,1.3rem)] font-normal leading-[1.9] text-white/65 text-center max-w-[680px] mx-auto">
            Every brand has a Soulprint — the underlying truth that makes it
            one of a kind. Many companies struggle to find it.{" "}
            <strong className="font-semibold text-white/90">
              bl<span className="text-rust">ā</span>kney
            </strong>{" "}
            exists to discern that Soulprint and uncover the DNA a business
            grows from — the identity that makes differentiation and
            positioning inevitable.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
