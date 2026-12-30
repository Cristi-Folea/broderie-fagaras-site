import Link from "next/link";
import ButtonLink from "./ButtonLink";
import ButtonLinkPrimary from "./ButtonLinkPrimary";

function HeroSection() {
  return (
    <section className="flex md:flex-row gap-10 px-6 items-center justify-around min-h-screen bg-blue-500 ">
      <div className="flex-1 bg-yellow-500 ">
        <h1 className="font-bold min-h-full text-3xl md:text-5xl bg-red-500">
          Atelier de broderie și personalizări textile.
        </h1>
        <p className="text-l py-5 md:text-xl">
          Cu atelier propriu în Făgăraș, brodăm și personalizăm prin transfer
          termic pentru branduri, echipe și comenzi din toată România și UE.
        </p>
        <div className="flex gap-4 flex-end ">
          <ButtonLink href="#galerie">Galerie</ButtonLink>
          <ButtonLinkPrimary href="#contact">Cere o ofertă</ButtonLinkPrimary>
        </div>
      </div>
      <div className="hidden md:block flex-1 min-w-50 bg-purple-500">WOOOW</div>
    </section>
  );
}

export default HeroSection;
