import Image from "next/image";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import { insights } from "@/data/home";

export default function Insights() {
  return (
    <section className="relative bg-white py-12 xl:py-[76px]">
      <Container>
        <p className="text-[17px] font-medium text-accent">{insights.eyebrow}</p>
        <h2 className="mt-3 text-[22px] font-medium text-ink">{insights.title}</h2>
        <p className="mt-3 max-w-[430px] text-[11px] font-normal leading-[1.6] text-black">{insights.text}</p>

        <div className="mt-8 grid gap-x-6 gap-y-7 lg:grid-cols-2">
          {insights.items.map((it) => (
            <article
              key={it.title}
              className="flex min-w-0 flex-col overflow-hidden rounded-[12px] border border-black/5 bg-white p-3 shadow-[0_10px_30px_rgba(0,0,0,0.10)] sm:flex-row"
            >
              <div className="relative h-[180px] w-full shrink-0 overflow-hidden rounded-[8px] sm:h-[180px] sm:w-[clamp(150px,24vw,246px)]">
                <Image src={it.image} alt={it.title} fill sizes="(min-width:640px) 246px, 100vw" className="object-cover" />
              </div>
              <div className="flex min-w-0 flex-1 flex-col py-2 sm:pl-5">
                <span className="inline-flex w-fit rounded-[4px] bg-accent px-3 py-1 text-[10px] font-medium text-white">
                  {it.tag}
                </span>
                <h3 className="mt-3 text-[15px] font-medium leading-[1.35] text-black">{it.title}</h3>
                <p className="mt-2 line-clamp-2 text-[11px] font-light leading-[1.5] text-black">{it.text}</p>
                <div className="mt-auto flex items-center justify-between pt-4">
                  <span className="text-[11px] font-medium text-[#111]">Read more...</span>
                  <span className="text-[11px] font-semibold text-[#111]">{it.source}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>

      <div className="pointer-events-none absolute inset-x-3 top-1/2 hidden -translate-y-1/2 items-center justify-between xl:flex">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent text-white">
          <Icon name="arrowLeft" className="h-4 w-4" />
        </span>
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent text-white">
          <Icon name="arrowRight" className="h-4 w-4" />
        </span>
      </div>
    </section>
  );
}
