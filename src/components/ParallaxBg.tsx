"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

export default function ParallaxBg({ src }: { src: string }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <div ref={ref} className="absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
      <motion.div
        style={{ y }}
        className="absolute inset-x-0 -top-[15%] -bottom-[15%]"
      >
        <Image
          src={src}
          alt=""
          fill
          sizes="100vw"
          quality={80}
          priority={false}
          className="object-cover"
          style={{ filter: "var(--image-grade)" }}
        />
      </motion.div>
    </div>
  );
}
