import { companies } from "../data/carousel-data";
import CarouselBarItem from "./CarouselBarItem";

function BaraCarusel() {
  return (
    <section className="overflow-hidden bg-primary">
      <div className="flex w-max animate-carousel">
        <div className="flex shrink-0 gap-8 pr-8 md:gap-22 md:pr-22">
          {companies.map((company) => (
            <CarouselBarItem key={company.name} company={company} />
          ))}
        </div>
        <div className="flex shrink-0 gap-8 pr-8 md:gap-22 md:pr-22">
          {companies.map((company) => (
            <CarouselBarItem key={company.name} company={company} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default BaraCarusel;
