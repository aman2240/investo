import Image from "next/image";
import Container from "@/components/ui/Container";
import { consultation } from "@/data/home";

export default function ConsultationBand() {
  return (
    <section className="relative isolate flex min-h-[360px] items-center overflow-hidden py-14 xl:min-h-[465px]">
      <Image src={consultation.bg} alt="" fill sizes="100vw" className="-z-10 object-cover" />
      <div className="absolute inset-0 -z-10 bg-black/55" />
      <Container>
        <p className="text-[13px] font-medium uppercase tracking-[0.06em] text-white xl:text-[15px]">{consultation.eyebrow}</p>
        <h2 className="mt-3 text-[28px] font-medium text-white xl:text-[34px]">{consultation.title}</h2>
        <p className="mt-3 max-w-[520px] text-[12px] font-light leading-[1.6] text-white xl:text-[13px]">{consultation.text}</p>
        <button
          type="button"
          className="mt-6 inline-flex h-[32px] items-center rounded-[6px] bg-accent px-4 text-[11px] font-medium text-white transition hover:bg-[#c9143f]"
        >
          {consultation.cta}
        </button>
      </Container>
    </section>
  );
}
