"use client";

import FadeIn from "@/components/FadeIn";

export default function WhyItMatters() {
  return (
    <section className="bg-warm-white section-pad parchment">
      <div className="grid grid-cols-1 md:grid-cols-[45%_1fr] gap-10 md:gap-16 max-w-[1100px] mx-auto">
        {/* Left column */}
        <FadeIn>
          <div>
            <div className="text-[0.6rem] font-medium text-rust tracking-[0.22em] uppercase mb-8">
              The Stakes
            </div>
            <h2 className="font-display text-[clamp(2.63rem,3.75vw,3.3rem)] font-semibold text-text-dark mb-9 uppercase tracking-[0.06em]">
              Why This Work Matters
            </h2>
            <div className="text-[clamp(1.12rem,1.4vw,1.26rem)] font-normal leading-[2] text-text-body">
              <p className="mb-5">
                It has never been easier to start a business, ship a product, or
                enter a market. And it has never been harder to stand out.
              </p>
              <p>
                When everything can be built, the question is no longer{" "}
                <em className="font-medium text-text-dark">can you execute</em> —
                it&rsquo;s{" "}
                <em className="font-medium text-text-dark">do you know who you are.</em>
              </p>
            </div>
          </div>
        </FadeIn>

        {/* Right column */}
        <FadeIn delay={0.15}>
          <div className="md:pt-14 text-[clamp(1rem,1.15vw,1.08rem)] font-normal leading-[2.05] text-text-body">
            <p className="font-medium text-text-dark mb-5">
              That clarity cannot be generated. It must be uncovered.
            </p>
            <p className="mb-5">
              When a company understands the deeper logic behind its existence
              — the emotional and philosophical catalyst that makes it original
              — strategy sharpens, identity aligns, and the brand becomes
              difficult to imitate. Even in a world where everything else can
              be copied.
            </p>
            <p className="mb-5">
              This is what creates{" "}
              <em className="font-medium text-text-dark">market resonance</em>:
              the moment a brand connects with real human desire, people
              recognize themselves in it, and it becomes meaningful in their
              lives — not just useful.
            </p>
            <p>
              Resonance drives traction, loyalty, and growth that compounds.
            </p>
          </div>
        </FadeIn>
      </div>

      {/* Pull quote */}
      <FadeIn delay={0.25}>
        <div className="max-w-[1100px] mx-auto pt-14 mt-14 border-t border-black/[0.08] text-center">
          <p className="font-body text-[clamp(1.55rem,2.6vw,2.1rem)] font-medium text-rust leading-[1.55]">
            Today, the most durable advantage is not speed.
            <br />
            It is identity.
          </p>
        </div>
      </FadeIn>
    </section>
  );
}
