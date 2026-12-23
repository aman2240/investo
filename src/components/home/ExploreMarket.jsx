import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import Container from "@/components/ui/Container";
import { markets } from "@/data/home";

export default function ExploreMarket() {
  return (
    <section className="bg-white py-12 xl:py-[76px]">
      <Container>
        <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
          <div>
            <p className="text-[16px] font-medium text-accent">{markets.eyebrow}</p>
            <h2 className="mt-3 text-[20px] font-medium text-ink">{markets.title}</h2>
          </div>
          <p className="max-w-[360px] text-[15px] font-light leading-[1.6] text-[#a7a7a7] xl:pt-2 xl:text-right xl:text-[16px]">
            {markets.text}
          </p>
        </div>

        <div className="no-scrollbar mt-8 flex snap-x gap-[10px] overflow-x-auto pb-2 xl:grid xl:grid-cols-5 xl:overflow-visible xl:pb-0">
          {markets.cities.map((c) => (
            <article
              key={c.name}
              className="flex w-[216px] shrink-0 snap-start flex-col overflow-hidden rounded-[10px] border border-[#ececec] bg-white shadow-[0_2px_10px_rgba(0,0,0,0.05)] xl:w-auto"
            >
              <div className="relative h-[124px] w-full">
                <Image src={c.image} alt={c.name} fill sizes="216px" className="object-cover" />
              </div>
              <div className="px-4 pb-3 pt-3">
                <h3 className="text-[16px] font-medium text-black">{c.name}</h3>
                <p className="mt-2 text-[12px]">
                  <span className="font-light text-[#8d8d8d]">Avg Price </span>
                  <span className="font-medium text-[#605f61]">{c.avg}</span>
                </p>
                <Link
                  href="#"
                  className="mt-3 flex h-[28px] items-center justify-between rounded-[6px] border border-[#e6e6e6] px-3 text-[11px] font-medium text-[#a4a4a4] transition hover:border-accent hover:text-accent"
                >
                  Explore {c.name}
                  <Icon name="arrowRight" className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
