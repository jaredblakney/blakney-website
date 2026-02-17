"use client";

import FadeIn from "@/components/FadeIn";

const tags = [
  "strategy frameworks",
  "psychology",
  "business design",
  "storytelling",
  "philosophy",
];

export default function About() {
  return (
    <section id="about" className="navy-gradient section-pad text-white border-t border-white/[0.05]">
      <div className="relative max-w-[1060px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr] gap-10 md:gap-20">
          {/* Left — heading + tags */}
          <FadeIn>
            <div className="md:sticky md:top-32">
              <div className="text-[0.6rem] font-medium text-gold/60 tracking-[0.25em] uppercase mb-8">
                Founder
              </div>
              <h2 className="font-display text-[clamp(2.6rem,3.8vw,3.4rem)] font-semibold leading-[1.15] tracking-[0.06em]">
                <span className="uppercase">About</span> bl<span className="text-rust">ā</span>kney
              </h2>

              <div className="flex flex-wrap gap-2 mt-10">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[0.72rem] font-normal text-white/55 px-3.5 py-1.5 border border-white/[0.08] rounded-[20px]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Right — body */}
          <FadeIn delay={0.1}>
            <div className="md:pt-14">
              <div className="text-[clamp(1.02rem,1.25vw,1.14rem)] font-normal leading-[2.1] text-white/75">
                <p className="mb-6">
                  bl<span className="text-rust">ā</span>kney is a brand strategy
                  practice founded by Jared Blakney, built on a single premise:
                  that the most important work a company can do is understand
                  itself.
                </p>
                <p className="mb-6">
                  After working across venture capital, startups, and entrepreneurship
                  — and obtaining his MBA, with a specialization in brand management,
                  from New York University&apos;s Stern School of Business — Jared
                  became increasingly interested in why certain brands resonate
                  immediately and last, while others struggle to connect and fade.
                </p>
                <p className="mb-6">
                  The answer is found in the internal motivations, human longings,
                  desires, and cultural context that shape a brand&apos;s identity and
                  expression.
                </p>
                <p>
                  bl<span className="text-rust">ā</span>kney exists to help founders
                  discern that identity and build from it.
                </p>
              </div>

              <p className="font-display text-[clamp(1.08rem,1.25vw,1.18rem)] italic text-gold mt-11 leading-[1.85]">
                bl<span className="text-rust">ā</span>kney works best with founders
                who believe their business exists for a reason worth uncovering — and
                building on.
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
