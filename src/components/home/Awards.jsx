import Image from "next/image";
import Container from "@/components/ui/Container";
import { awards } from "@/data/home";

export default function Awards() {
  return (
    <section className="bg-mist py-12 xl:py-[76px]">
      <Container>
        <p className="text-[16px] font-medium text-accent">{awards.eyebrow}</p>
        <h2 className="mt-3 text-[24px] font-medium text-black xl:text-[26px]">{awards.title}</h2>
        <p className="mt-3 max-w-[480px] text-[11px] font-normal leading-[1.6] text-black">{awards.text}</p>

        <div className="mt-8 grid gap-x-6 gap-y-7 lg:grid-cols-2">
          {awards.items.map((it) => (
            <article
              key={it.title}
              className="flex min-w-0 flex-col overflow-hidden rounded-[12px] bg-white p-3 shadow-[0_6px_20px_rgba(0,0,0,0.06)] sm:flex-row"
            >
              <div className="relative h-[180px] w-full shrink-0 overflow-hidden rounded-[8px] [container-type:size] sm:w-[clamp(150px,24vw,246px)]">
  <Image
    src={it.image}
    alt={it.title}
    fill
    sizes={
      it.rotate === 90
        ? "(min-width:640px) 330px, 135vw"
        : "(min-width:640px) 246px, 100vw"
    }
    className={
      it.rotate === 90
        ? "!left-1/2 !top-1/2 !h-[100cqw] !w-[100cqh] !max-w-none -translate-x-1/2 -translate-y-1/2 rotate-90 object-cover object-[20%_50%]"
        : "object-cover"
    }
  />
</div>
              <div className="flex min-w-0 flex-1 flex-col py-2 sm:pl-5">
                <span className="inline-flex w-fit rounded-[4px] bg-accent px-3 py-1 text-[10px] font-semibold text-white">
                  {it.tag}
                </span>
                <h3 className="mt-3 text-[15px] font-medium leading-[1.35] text-black">{it.title}</h3>
                <p className="mt-2 text-[10px] font-light leading-[1.5] text-black">{it.text}</p>
                <div className="mt-auto flex items-center justify-between pt-4">
                  <span className="text-[10px] font-medium text-[#111]">Read more...</span>
                  <span className="text-[11px] font-medium text-[#111]">{it.source}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <button
          type="button"
          className="mt-8 h-[30px] w-full rounded-[6px] bg-accent text-[11px] font-medium text-white transition hover:bg-[#c9143f]"
        >
          {awards.cta}
        </button>
      </Container>
    </section>
  );
}
