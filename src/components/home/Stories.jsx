import Image from "next/image";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import { stories } from "@/data/home";

export default function Stories() {
  return (
    <section className="bg-dark py-14 text-white xl:py-[86px]">
      <Container className="grid gap-10 xl:grid-cols-[minmax(0,260px)_minmax(0,1fr)_minmax(0,290px)] xl:items-center xl:gap-6">
        <div className="min-w-0">
          <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-white/80">{stories.eyebrow}</p>
          <h2 className="mt-3 text-[28px] font-light leading-[1.25] text-white xl:text-[30px]">
            {stories.title.split(" ").slice(0, 3).join(" ")}
            <br />
            {stories.title.split(" ").slice(3).join(" ")}
          </h2>
          <p className="mt-4 max-w-[230px] text-[12px] font-light leading-[1.7] text-white/85">{stories.text}</p>
          <a href="#stories" className="mt-6 inline-flex items-center gap-3 text-[13px] font-medium text-white hover:text-accent">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15">
              <Icon name="play" className="h-3.5 w-3.5 translate-x-[1px]" />
            </span>
            {stories.link}
          </a>
        </div>

        <div className="min-w-0 overflow-hidden rounded-[10px] border border-white/10 bg-[#0e1613]">
          <div className="relative h-[220px] w-full sm:h-[300px]">
            <Image src={stories.thumb} alt="Video testimonial" fill sizes="(min-width:1280px) 571px, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-black/25" />
            <button
              type="button"
              aria-label="Play testimonial video"
              className="absolute left-1/2 top-1/2 inline-flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/50 bg-white/25 backdrop-blur-sm transition hover:bg-white/40"
            >
              <Icon name="play" className="h-5 w-5 translate-x-[2px] text-white" />
            </button>
          </div>
          <div className="px-5 pb-5 pt-4">
            <p className="text-[12px] font-light leading-[1.7] text-white/90">{stories.main.quote}</p>
            <p className="mt-3 text-[12px] font-medium text-white">— {stories.main.author}</p>
            <p className="text-[11px] font-light italic text-white/70">{stories.main.role}</p>
          </div>
        </div>

        <ul className="space-y-4">
          {stories.side.map((s) => (
            <li key={s.name} className="flex items-center gap-3 rounded-[8px] border border-white/10 bg-white/[0.03] p-2.5">
              <div className="relative h-[56px] w-[96px] shrink-0 overflow-hidden rounded-[6px]">
                <Image src={s.image} alt={s.name} fill sizes="96px" className="object-cover" />
                <span className="absolute inset-0 flex items-center justify-center bg-black/25">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/30">
                    <Icon name="play" className="h-2.5 w-2.5 translate-x-[1px] text-white" />
                  </span>
                </span>
              </div>
              <div>
                <p className="text-[13px] font-semibold text-white">{s.name}</p>
                <p className="mt-1 text-[11px] font-normal text-white/70">
                  InvestoXpert in <span className="text-accent">{s.city}</span>
                </p>
              </div>
            </li>
          ))}
        </ul>

        <div className="flex justify-center gap-2 xl:col-span-3 xl:col-start-2" aria-hidden="true">
          {[0, 1, 2, 3].map((d) => (
            <span key={d} className={`h-1.5 w-1.5 rounded-full ${d === 0 ? "bg-white" : "bg-white/35"}`} />
          ))}
        </div>
      </Container>
    </section>
  );
}
