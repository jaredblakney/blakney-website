"use client";

import { useState } from "react";
import { submitContact } from "@/app/actions";
import FadeIn from "@/components/FadeIn";
import ParallaxBg from "@/components/ParallaxBg";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    const form = e.currentTarget;
    const formData = new FormData(form);
    const result = await submitContact(formData);

    if (result.success) {
      setStatus("sent");
      form.reset();
    } else {
      setStatus("error");
      setErrorMsg(result.error || "Something went wrong.");
    }
  }

  const inputClass =
    "w-full bg-transparent border-b border-white/[0.12] px-0 py-3 text-[0.92rem] text-white/90 placeholder:text-white/[0.18] outline-none focus:border-gold/45 transition-colors";

  return (
    <section id="contact" className="relative overflow-hidden section-pad text-white border-t border-white/[0.05]">
      <ParallaxBg src="/invitation-doorway.jpg" />
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{ background: "rgba(5,21,36,0.82)" }}
      />

      <div className="relative z-[2] max-w-[1060px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr] gap-10 md:gap-20 items-start">
          {/* Left — invitation */}
          <FadeIn>
            <div>
              <div className="text-[0.6rem] font-medium text-gold/60 tracking-[0.25em] uppercase mb-8">
                An Invitation
              </div>

              <h2 className="font-display text-[clamp(2.2rem,3.2vw,2.8rem)] font-semibold text-white/90 leading-[1.3] mb-8 uppercase tracking-[0.06em]">
                Let&rsquo;s Talk
              </h2>

              <p className="text-[clamp(1.08rem,1.3vw,1.2rem)] font-normal text-white/70 leading-[1.9] mb-6">
                If you&rsquo;re building something that deserves to be
                understood — not just marketed — we should talk.
              </p>

              <p className="text-[1rem] font-normal text-white/55 leading-[2] mb-5">
                bl<span className="text-rust">ā</span>kney works with a small number
                of founders and teams at a time to ensure depth and care in every
                engagement.
              </p>

              <p className="font-display text-[1rem] italic text-gold/70 leading-[1.8]">
                Every engagement begins with a conversation.
              </p>
            </div>
          </FadeIn>

          {/* Right — form */}
          <FadeIn delay={0.15}>
            <div className="w-full md:pt-14">
              {status === "sent" ? (
                <div className="py-12 text-center">
                  <p className="text-[1.1rem] font-medium text-white/90 mb-3">
                    Thank you.
                  </p>
                  <p className="text-[0.92rem] text-white/55">
                    We&rsquo;ll be in touch soon.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="mb-5">
                    <label className="block text-[0.66rem] font-medium text-white/60 tracking-[0.12em] uppercase mb-2.5">
                      Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Your name"
                      className={inputClass}
                    />
                  </div>

                  <div className="mb-5">
                    <label className="block text-[0.66rem] font-medium text-white/60 tracking-[0.12em] uppercase mb-2.5">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="you@company.com"
                      className={inputClass}
                    />
                  </div>

                  <div className="mb-5">
                    <label className="block text-[0.66rem] font-medium text-white/60 tracking-[0.12em] uppercase mb-2.5">
                      Company{" "}
                      <span className="text-[0.6rem] font-normal text-white/25 normal-case tracking-normal">
                        (optional)
                      </span>
                    </label>
                    <input
                      type="text"
                      name="company"
                      placeholder="Your company"
                      className={inputClass}
                    />
                  </div>

                  <div className="mb-8">
                    <label className="block text-[0.66rem] font-medium text-white/60 tracking-[0.12em] uppercase mb-2.5">
                      Message
                    </label>
                    <textarea
                      name="message"
                      required
                      placeholder="Tell us about your project"
                      className={`${inputClass} resize-y min-h-[100px]`}
                    />
                  </div>

                  {status === "error" && (
                    <p className="text-[0.82rem] text-rust mb-4">{errorMsg}</p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="cta-hover text-[0.76rem] font-medium text-white/90 tracking-[0.12em] uppercase bg-transparent border border-gold/60 px-10 py-[0.9rem] hover:border-gold transition-colors duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {status === "sending" ? "Sending..." : "Start a conversation"}
                  </button>
                </form>
              )}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
