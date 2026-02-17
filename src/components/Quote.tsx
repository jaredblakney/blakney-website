"use client";

import { motion } from "framer-motion";

export default function Quote() {
  return (
    <section className="bg-cream py-[clamp(7rem,14vw,12rem)] px-8">
      <motion.blockquote
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 1.4, ease: "easeOut" }}
        className="max-w-[900px] mx-auto text-center"
      >
        {/* Gold ornament */}
        <div className="flex items-center justify-center mb-14">
          <div className="w-8 h-[1px] bg-gold/30" />
          <div className="w-1.5 h-1.5 rotate-45 border border-gold/40 mx-3" />
          <div className="w-8 h-[1px] bg-gold/30" />
        </div>

        <p className="font-display text-[clamp(2.2rem,4.2vw,3.8rem)] font-normal italic text-text-dark/80 leading-[1.3]">
          &ldquo;I saw the angel in the marble
          <br className="hidden md:block" />
          {" "}and carved until I set it free.&rdquo;
        </p>
        <cite className="block mt-10 text-[0.78rem] font-medium text-text-body/50 tracking-[0.18em] uppercase not-italic">
          Michelangelo
        </cite>
      </motion.blockquote>
    </section>
  );
}
