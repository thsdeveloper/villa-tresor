"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: "#inicio", label: "Início" },
    { href: "#pacotes", label: "Pacotes" },
    { href: "#servicos", label: "Serviços" },
    { href: "#degustacao", label: "Degustação" },
    { href: "#depoimentos", label: "Depoimentos" },
    { href: "#localizacao", label: "Localização" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 glass-nav border-b border-primary/20">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-forest flex items-center justify-center border border-primary">
            <span className="text-primary font-display text-xl">
              VT
            </span>
          </div>
          <span className="font-display text-2xl tracking-widest text-primary">
            VILLA TRÉSOR
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 text-sm font-medium tracking-wider uppercase text-white">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hover:text-primary transition"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* CTA Button */}
        <Link
          href="#degustacao"
          className="hidden md:block bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-full font-semibold transition text-sm"
        >
          AGENDAR VISITA
        </Link>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Menu"
        >
          <span className="material-icons text-3xl">
            {isMenuOpen ? "close" : "menu"}
          </span>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-forest-dark/95 backdrop-blur-lg border-t border-primary/20">
          <div className="px-6 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-white hover:text-primary transition text-sm font-medium tracking-wider uppercase py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="#degustacao"
              className="bg-primary text-white px-6 py-3 rounded-full font-semibold text-center text-sm mt-2"
              onClick={() => setIsMenuOpen(false)}
            >
              AGENDAR VISITA
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
