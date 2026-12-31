"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="sticky top-0 z-50 border-b backdrop-blur-3xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link
            href="/"
            className="text-lg font-bold tracking-tight"
            onClick={closeMenu}
          >
            Atelier Broderie Făgăraș
          </Link>

          {/* Meniu desktop */}
          <div className="hidden items-center gap-8 md:flex">
            <Link href="#despre" className="text-sm font-medium">
              Despre noi
            </Link>
            <Link href="#servicii" className="text-sm font-medium">
              Servicii
            </Link>
            <Link href="#galerie" className="text-sm font-medium">
              Galerie
            </Link>
            <Link
              href="/contact"
              className="rounded-full border px-4 py-2 text-sm font-medium"
            >
              Contact
            </Link>
          </div>

          {/* Buton mobil */}
          <button
            type="button"
            className="rounded-md border p-2 md:hidden"
            onClick={() => setIsOpen((open) => !open)}
            aria-label={isOpen ? "Închide meniul" : "Deschide meniul"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Meniu mobil */}
      {isOpen && (
        <div id="mobile-menu" className="border-t px-4 py-4 md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 sm:px-2">
            <Link
              href="#despre"
              className="rounded-md px-3 py-3 font-medium"
              onClick={closeMenu}
            >
              Despre noi
            </Link>
            <Link
              href="#servicii"
              className="rounded-md px-3 py-3 font-medium"
              onClick={closeMenu}
            >
              Servicii
            </Link>
            <Link
              href="#galerie"
              className="rounded-md px-3 py-3 font-medium"
              onClick={closeMenu}
            >
              Galerie
            </Link>
            <Link
              href="/contact"
              className="mt-2 rounded-md border px-3 py-3 text-center font-medium"
              onClick={closeMenu}
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Header;
