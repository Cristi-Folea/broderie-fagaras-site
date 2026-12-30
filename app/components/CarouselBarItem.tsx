import Image from "next/image";
import type { Company } from "../data/carousel-data";

type CarouselItemProps = {
  company: Company;
};

function CarouselBarItem({ company }: CarouselItemProps) {
  return (
    <div className="flex items-center gap-2">
      <Image
        src={company.logo}
        alt={company.alt}
        width={120}
        height={60}
        className="h-auto grayscale w-20 md:w-[100px] "
      />
      {/* <span>{company.name}</span> */}
    </div>
  );
}

export default CarouselBarItem;
