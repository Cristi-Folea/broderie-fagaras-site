import { FaFacebook, FaInstagram } from "react-icons/fa";
import Image from "next/image";
import FooterLink from "./FooterLink";

function Footer() {
  return (
    <footer>
      <div className="flex w-full flex-col items-start justify-around p-10 md:flex-row border-b border-border ">
        <div className="p-5 md:border-r md:border-border md:pr-10">
          <div className="flex items-center gap-3">
            <h2 className="pb-6 text-2xl font-bold text-primary">
              Atelier Broderie Făgăraș
            </h2>
          </div>
          <div className="flex gap-6 pb-5">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <FaInstagram className="cursor-pointer text-2xl hover:scale-110 transition-all duration-100" />
            </a>

            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              <FaFacebook className="cursor-pointer text-2xl hover:scale-110 transition-all duration-100" />
            </a>
          </div>
          <h2 className="text-sm font-semibold pb-2">PROGRAM</h2>
          Luni - Vineri : 10:00 - 17:00
        </div>

        <div className="p-5">
          <h3 className="pb-4 text-xl font-bold text-primary">Companie</h3>
          <ul className="text-muted">
            <FooterLink href="/contact">Contact</FooterLink>
            <FooterLink href="#servicii">Servicii</FooterLink>
            <FooterLink href="#galerie">Galerie</FooterLink>
            <FooterLink href="#blog">Blog</FooterLink>
          </ul>
        </div>

        <div className="p-5">
          <h3 className="pb-4 text-xl font-bold text-primary">Contact</h3>
          <ul className="text-muted">
            <FooterLink href="">Adresa: Str. Cetatii Nr. 9</FooterLink>
            <FooterLink href="">Telefon: 0762484411</FooterLink>
            <FooterLink href="">atelierbroderiefagaras@yahoo.com</FooterLink>
          </ul>
        </div>
      </div>

      <div className="md:flex justify-around gap-1 p-2 text-center text-sm">
        <p>© Copyright 2026 Atelier Broderie Făgăraș.</p>
        <p>Made with 3 by Cristi</p>
      </div>
    </footer>
  );
}

export default Footer;
