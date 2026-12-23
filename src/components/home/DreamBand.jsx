import Image from "next/image";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import { dream } from "@/data/home";

export default function DreamBand() {
  return (
    <section className="relative overflow-hidden bg-[#e7e8e9]">
      <Container className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between xl:gap-10">
        <div className="min-w-0 max-w-[770px] py-12 xl:py-[70px]">
          <h2 className="text-[34px] font-medium leading-[1.2] text-[#111] md:text-[44px] xl:text-[56px]">{dream.title}</h2>
          <p className="mt-5 max-w-[700px] text-[16px] font-normal leading-[1.5] text-[#111] xl:text-[20px]">{dream.text}</p>
          <a
            href="#contact"
            className="mt-6 inline-flex h-[48px] items-center gap-3 rounded-[8px] bg-accent px-6 text-[16px] font-medium text-white transition hover:bg-[#c9143f] xl:h-[58px] xl:px-8 xl:text-[19px]"
          >
            {dream.cta}
            <Icon name="arrowRight" className="h-4 w-4" />
          </a>
        </div>
        <div className="relative h-[230px] w-full shrink-0 xl:h-[330px] xl:w-[430px]">
          <Image src={dream.image} alt="Happy family" fill sizes="(min-width:1280px) 430px, 100vw" className="object-contain object-bottom" />
        </div>
      </Container>
    </section>
  );
}
