"use client";

import { motion } from "framer-motion";

export default function Journal() {
  return (
    <section className="bg-cream py-[clamp(5rem,10vw,8rem)] px-8">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="max-w-[720px] mx-auto text-center"
      >
        <div className="flex items-center justify-center mb-10">
          <div className="w-8 h-[1px] bg-gold/30" />
          <div className="w-1.5 h-1.5 rotate-45 border border-gold/40 mx-3" />
          <div className="w-8 h-[1px] bg-gold/30" />
        </div>

        <p className="font-display text-[clamp(2rem,3.8vw,3.2rem)] font-normal italic text-text-dark/75 leading-[1.35]">
          Differentiation begins at the source.
        </p>
        <p className="font-display text-[clamp(2rem,3.8vw,3.2rem)] font-semibold text-text-dark leading-[1.35] mt-3 not-italic">
          Great brands are not designed — they are set free.
        </p>
      </motion.div>
    </section>
  );
}
