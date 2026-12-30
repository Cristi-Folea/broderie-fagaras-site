import { FaFacebook, FaInstagram } from "react-icons/fa";
import Image from "next/image";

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
              <FaInstagram className="cursor-pointer text-2xl hover:text-accent" />
            </a>

            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              <FaFacebook className="cursor-pointer text-2xl hover:text-accent" />
            </a>
          </div>
          <h2 className="text-sm font-semibold pb-2">PROGRAM</h2>
          Luni - Vineri : 10:00 - 17:00
        </div>

        <div className="p-5">
          <h3 className="pb-4 text-xl font-bold text-primary">Companie</h3>
          <ul className="text-muted">
            <li className="cursor-pointer pb-2 text-base font-semibold hover:text-accent">
              Despre noi
            </li>
            <li className="cursor-pointer pb-2 text-base font-semibold hover:text-accent">
              Servicii
            </li>
            <li className="cursor-pointer pb-2 text-base font-semibold hover:text-accent">
              Galerie
            </li>
            <li className="cursor-pointer pb-2 text-base font-semibold hover:text-accent">
              Blog
            </li>
          </ul>
        </div>

        <div className="p-5">
          <h3 className="pb-4 text-xl font-bold text-primary">Contact</h3>
          <ul className="text-muted">
            <li className="cursor-pointer pb-2 text-base font-semibold hover:text-accent">
              Adresa: Str. Cetatii Nr. 9...
            </li>
            <li className="cursor-pointer pb-2 text-base font-semibold hover:text-accent">
              Telefon: 0762484411
            </li>
            <li className="cursor-pointer pb-2 text-base font-semibold hover:text-accent">
              Email: atelierbroderifagaras@yahoo.com
            </li>
          </ul>
        </div>
      </div>

      <div className="flex-col md:flex justify-around gap-1 p-2 text-center text-sm">
        <p>© Copyright 2026 Atelier Broderie Făgăraș.</p>
        <p>Made with 3 by Cristi</p>
      </div>
    </footer>
  );
}

export default Footer;
