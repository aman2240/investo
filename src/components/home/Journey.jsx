import Image from "next/image";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import { journey } from "@/data/home";

export default function Journey() {
  return (
    <section className="bg-white py-12 xl:py-[70px]">
      <Container>
        <div className="flex flex-col overflow-hidden bg-[#0a0e17] md:flex-row">
          <div className="px-6 py-8 md:w-1/2 md:px-10 md:py-10">
            <p className="inline-block border-b border-accent pb-1 text-[11px] font-medium uppercase tracking-[0.08em] text-accent">
              {journey.eyebrow}
            </p>
            <h2 className="mt-4 text-[30px] font-medium leading-[1.2] text-white xl:text-[38px]">{journey.title}</h2>
            <p className="mt-4 max-w-[340px] text-[12px] font-light leading-[1.7] text-white/75">{journey.text}</p>
          </div>
          <div className="relative min-h-[230px] md:min-h-[300px] md:w-1/2">
            <Image src={journey.banner} alt="InvestoXpert advisor with a family" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="inline-block border-b border-[#111] pb-1 text-[11px] font-medium uppercase tracking-[0.12em] text-[#111]">
            {journey.commitTitle}
          </p>
          <p className="mx-auto mt-3 max-w-[430px] text-[11px] font-light leading-[1.7] text-black">{journey.commitText}</p>
        </div>

        <ol className="relative mx-auto mt-8 max-w-[1120px] space-y-8 md:mt-10 md:space-y-12">
          <span aria-hidden="true" className="absolute left-1/2 top-2 hidden h-[calc(100%-16px)] w-px -translate-x-1/2 bg-[#161616] md:block" />
          {journey.steps.map((s, i) => {
            const textLeft = i % 2 === 1;
            return (
              <li key={s.n} className="relative grid items-center gap-5 md:grid-cols-2 md:gap-12">
                <div className={`relative h-[210px] overflow-hidden rounded-[4px] sm:h-[240px] ${textLeft ? "md:order-2" : "md:order-1"}`}>
                  <Image src={s.image} alt={s.title} fill sizes="(min-width:768px) 48vw, 100vw" className="object-cover" />
                </div>

                <div className={`flex min-w-0 items-start gap-4 ${textLeft ? "md:order-1 md:justify-start" : "md:order-2 md:flex-row-reverse md:justify-start"}`}>
                  <span className="inline-flex h-[70px] w-[70px] shrink-0 items-center justify-center rounded-full bg-[#fbd7e0] text-accent">
                    <Icon name={s.icon} className="h-7 w-7" />
                  </span>
                  <div className={textLeft ? "md:text-left" : "md:text-left"}>
                    <div className="flex items-baseline gap-3">
                      <span className="text-[26px] font-medium leading-none text-[#111]">{s.n}</span>
                      <h3 className="text-[17px] font-medium text-[#111]">{s.title}</h3>
                    </div>
                    <span aria-hidden="true" className="mt-1 block h-px w-4 bg-[#111]" />
                    <p className="mt-2 text-[11px] font-medium text-[#111]">{s.sub}</p>
                    <p className="mt-2 max-w-[250px] text-[11px] font-light leading-[1.7] text-[#111]">{s.text}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
