"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const navLinks = [
  { label: "Philosophy", href: "#philosophy" },
  { label: "The Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = (e: React.MouseEvent, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }
    setMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 border-b ${
        scrolled
          ? "bg-[rgba(5,21,36,0.92)] backdrop-blur-[10px] border-white/[0.06]"
          : "bg-transparent border-transparent"
      }`}
    >
      <div className="px-6 md:px-14 h-16 flex items-center justify-between">
        <Link
          href="/"
          className={`font-display text-[1.25rem] font-bold tracking-[0.2em] transition-colors duration-300 ${
            scrolled ? "text-white/90" : "text-[#3D352C]"
          }`}
        >
          bl<span className="text-rust">ā</span>kney
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-9">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={(e) => handleClick(e, link.href)}
              className={`text-[0.7rem] font-medium tracking-[0.12em] uppercase transition-colors duration-300 ${
                scrolled
                  ? "text-white/70 hover:text-white/90"
                  : "text-[#5C5043] hover:text-[#3D352C]"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="#contact"
            onClick={(e) => handleClick(e, "#contact")}
            className={`text-[0.7rem] font-medium tracking-[0.06em] border px-5 py-2 transition-all duration-300 ${
              scrolled
                ? "text-white/90 border-gold/50 hover:bg-gold/10 hover:border-gold"
                : "text-[#3D352C] border-[#A89880]/60 hover:border-[#A89880]"
            }`}
          >
            Start a conversation
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-3 -mr-2"
          aria-label="Menu"
        >
          <span className={`block w-5 h-[1.5px] mb-[4.5px] transition-colors duration-300 ${scrolled ? "bg-white/90" : "bg-[#3D352C]"}`} />
          <span className={`block w-5 h-[1.5px] mb-[4.5px] transition-colors duration-300 ${scrolled ? "bg-white/90" : "bg-[#3D352C]"}`} />
          <span className={`block w-5 h-[1.5px] transition-colors duration-300 ${scrolled ? "bg-white/90" : "bg-[#3D352C]"}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 bg-[rgba(5,21,36,0.97)] backdrop-blur-[12px] border-b border-white/[0.06] ${
          menuOpen ? "max-h-[400px]" : "max-h-0 border-b-0"
        }`}
      >
        <div className="px-6 py-6 flex flex-col gap-5">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={(e) => handleClick(e, link.href)}
              className="text-[0.7rem] font-medium text-white/70 tracking-[0.12em] uppercase hover:text-white/90 transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <a
            href="#contact"
            onClick={(e) => handleClick(e, "#contact")}
            className="text-[0.7rem] font-medium text-white/90 tracking-[0.06em] border border-gold/50 px-5 py-2 self-start hover:bg-gold/10 transition-colors"
          >
            Start a conversation
          </a>
        </div>
      </div>
    </nav>
  );
}
