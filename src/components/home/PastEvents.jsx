import Image from "next/image";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import { events } from "@/data/home";

export default function PastEvents() {
  return (
    <section className="bg-white py-12 xl:py-[76px]">
      <Container className="flex flex-col gap-8 xl:flex-row xl:items-center xl:justify-between xl:gap-6">
        <div className="min-w-0 xl:w-[280px] xl:shrink-0">
          <p className="text-[13px] font-medium text-accent">{events.eyebrow}</p>
          <h2 className="mt-2 text-[20px] font-medium leading-snug text-ink">{events.title}</h2>
          <p className="mt-3 text-[12px] font-light leading-[1.7] text-black">{events.text}</p>
          <button
            type="button"
            className="mt-5 inline-flex h-[32px] items-center gap-2 rounded-[6px] bg-accent px-4 text-[11px] font-medium text-white transition hover:bg-[#c9143f]"
          >
            {events.cta}
            <Icon name="arrowRight" className="h-3.5 w-3.5" />
          </button>
        </div>

        <ul className="no-scrollbar flex min-w-0 flex-1 gap-3 overflow-x-auto pb-2 xl:grid xl:grid-cols-[1.6fr_1fr_1fr_1fr] xl:overflow-visible xl:pb-0">
          {events.items.map((e, i) => (
            <li
              key={e.name + i}
              className={`relative h-[193px] shrink-0 overflow-hidden rounded-[12px] xl:w-auto xl:shrink ${
                i === 0 ? "w-[300px]" : "w-[169px]"
              }`}
            >
              <Image src={e.image} alt={e.name} fill sizes="316px" className="object-cover" />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0)_35%,rgba(0,0,0,0.85)_100%)]" />
              <div className="absolute inset-x-0 bottom-0 p-3 text-white">
                <p className="text-[10px] font-semibold uppercase leading-tight">{e.name}</p>
                <p className="mt-1 flex items-center gap-1 text-[9px] font-light">
                  <Icon name="pin" className="h-2.5 w-2.5" /> {e.city}
                </p>
                <p className="mt-0.5 flex items-center gap-1 text-[9px] font-light">
                  <Icon name="users" className="h-2.5 w-2.5" /> {e.attendees}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-white xl:inline-flex" aria-hidden="true">
          <Icon name="arrowRight" className="h-4 w-4" />
        </span>
      </Container>
    </section>
  );
}
