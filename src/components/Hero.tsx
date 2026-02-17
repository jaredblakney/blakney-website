"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="hero-plaster min-h-screen flex flex-col items-center justify-center text-center">
      <div className="relative z-[2] px-8">
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="font-display text-[clamp(3.2rem,10vw,9rem)] font-normal text-[#3D352C] tracking-[0.15em] md:tracking-[0.3em] mb-[clamp(2.5rem,4vw,4rem)]"
        >
          bl<span className="text-rust">ā</span>kney
        </motion.h1>

        <div className="max-w-[640px] mx-auto mb-[clamp(4rem,6vw,6.5rem)]">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
            className="font-body text-[clamp(1rem,1.3vw,1.15rem)] font-normal text-[#8A7C68] tracking-[0.08em] uppercase leading-[1.6]"
          >
            We uncover what makes brands
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.6 }}
            className="font-serif text-[clamp(3.2rem,5.5vw,5rem)] italic text-[#3D352C] leading-[1.1] mt-2"
          >
            inevitable.
          </motion.p>
        </div>

        <motion.a
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.9 }}
          href="#contact"
          className="cta-hover inline-block text-[0.78rem] font-medium text-[#5C5043] tracking-[0.12em] uppercase border border-[#A89880] px-12 py-[1rem] transition-colors duration-200"
        >
          Start a conversation
        </motion.a>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-[2] flex flex-col items-center gap-3"
      >
        <span className="text-[0.58rem] font-medium text-[#8A7C68]/50 tracking-[0.25em] uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
          className="w-[1px] h-6 bg-gradient-to-b from-[#8A7C68]/35 to-transparent"
        />
      </motion.div>
    </section>
  );
}
