import Image from "next/image";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import { presence } from "@/data/home";

export default function Presence() {
  return (
    <section className="bg-white py-12 xl:py-[76px]">
      <Container>
        <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <p className="text-[16px] font-medium text-accent">{presence.eyebrow}</p>
            <h2 className="mt-3 text-[20px] font-medium text-ink">{presence.title}</h2>
          </div>
          <p className="max-w-[390px] text-[12px] font-light leading-[1.6] text-black xl:text-right">
            {presence.text}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2 xl:grid-cols-4">
          {presence.offices.map((o) => (
            <article
              key={o.city}
              className="flex min-w-0 flex-col overflow-hidden rounded-[12px] border border-black/5 bg-white shadow-[0_10px_28px_rgba(0,0,0,0.10)]"
            >
              <div className="relative h-[170px] w-full">
                <Image src={o.image} alt={o.city} fill sizes="(min-width:1280px) 272px, (min-width:640px) 50vw, 100vw" className="object-cover" />
                <span className="absolute left-3 top-3 rounded-[4px] bg-accent px-2.5 py-1 text-[10px] font-bold text-white">
                  {o.type}
                </span>
              </div>
              <div className="p-4">
                <h3 className="text-[18px] font-medium text-[#222]">{o.city}</h3>
                <ul className="mt-3 space-y-1.5 text-[10px] font-normal leading-[1.5] text-black">
                  <li className="flex gap-2">
                    <Icon name="pin" className="mt-[1px] h-3 w-3 shrink-0" />
                    <span>{o.address}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Icon name="clock" className="h-3 w-3 shrink-0" />
                    <span>{presence.hours}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Icon name="phone" className="h-3 w-3 shrink-0" />
                    <span>{presence.phone}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Icon name="mail" className="h-3 w-3 shrink-0" />
                    <span>{presence.email}</span>
                  </li>
                </ul>
                <div className="mt-4 flex gap-2">
                  <a
                    href={`https://www.google.com/maps/search/${encodeURIComponent(o.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-[28px] flex-1 items-center justify-center rounded-[6px] border border-[#dcdcdc] text-[10px] font-medium text-black transition hover:border-accent hover:text-accent"
                  >
                    View On Maps
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex h-[28px] flex-1 items-center justify-center rounded-[6px] bg-accent text-[10px] font-medium text-white transition hover:bg-[#c9143f]"
                  >
                    Book Appointment
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 rounded-[8px] bg-[linear-gradient(90deg,#1e0507_0%,#830f2b_50%,#1e0507_100%)] px-8 py-6 sm:grid-cols-2 xl:grid-cols-4">
          {presence.stats.map((s) => (
            <div key={s.title} className="flex min-w-0 items-center gap-3 xl:gap-4">
              <Icon name={s.icon} className="h-9 w-9 shrink-0 text-white" strokeWidth={1.4} />
              <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1">
                {s.value && <span className="text-[29px] font-normal leading-none text-white">{s.value}</span>}
                <div>
                  <p className="text-[12px] font-medium leading-tight text-white">{s.title}</p>
                  <p className="mt-1 text-[10px] font-normal leading-tight text-white/80">{s.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
