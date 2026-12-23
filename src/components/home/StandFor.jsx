import Image from "next/image";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import { standFor } from "@/data/home";

export default function StandFor() {
  return (
    <section className="bg-white pb-12 pt-12 xl:pb-[70px] xl:pt-[60px]">
      <Container>
        <div className="flex flex-col gap-8 xl:flex-row xl:items-start xl:justify-between">
          <div className="min-w-0 xl:pt-10">
            <h2 className="text-[36px] font-medium leading-tight text-black xl:text-[44px]">{standFor.title}</h2>
            <span aria-hidden="true" className="mt-3 block h-[2px] w-9 bg-[#111]" />
            <p className="mt-5 max-w-[330px] text-[16px] font-medium leading-[1.5] text-black xl:text-[17px]">
              {standFor.sub}
            </p>
          </div>
          <div className="relative h-[300px] w-full min-w-0 overflow-hidden sm:h-[380px] xl:h-[470px] xl:w-[min(65%,700px)] xl:shrink-0">
            <Image src={standFor.image} alt="The InvestoXpert team" fill sizes="(min-width:1280px) 700px, 100vw" className="object-cover" />
          </div>
        </div>

        <div className="relative z-10 mx-auto -mt-4 grid max-w-[1120px] grid-cols-1 divide-y divide-[#ececec] rounded-[12px] bg-white px-2 py-2 shadow-[0_10px_40px_rgba(0,0,0,0.12)] sm:grid-cols-2 xl:-mt-24 xl:grid-cols-4 xl:divide-x xl:divide-y-0">
          {standFor.values.map((v) => (
            <article key={v.title} className="flex flex-col items-center px-6 py-6 text-center">
              <Icon name={v.icon} className="h-9 w-9 text-black" strokeWidth={1.6} />
              <h3 className="mt-3 text-[15px] font-medium text-black">{v.title}</h3>
              <p className="mt-3 text-[12px] font-light leading-[1.65] text-black">{v.text}</p>
              <span aria-hidden="true" className="mt-4 h-[2px] w-6 bg-[#111]" />
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
