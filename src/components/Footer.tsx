import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-navy-deep border-t border-white/[0.04]">
      <div className="max-w-[1060px] mx-auto px-6 md:px-14 py-14 md:py-16">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-10">
          {/* Left — logo + tagline */}
          <div>
            <span className="font-display text-[1.4rem] font-bold text-white/90 tracking-[0.2em] block mb-3">
              bl<span className="text-rust">ā</span>kney
            </span>
            <p className="text-[0.74rem] font-normal text-white/35 leading-[1.7] max-w-[280px]">
              A brand strategy practice helping founders
              uncover what makes their business inevitable.
            </p>
          </div>

          {/* Right — links + copyright */}
          <div className="flex flex-col items-start md:items-end gap-5">
            <p className="text-[0.65rem] text-white/25">
              &copy; {new Date().getFullYear()} bl<span className="text-rust/50">ā</span>kney. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
