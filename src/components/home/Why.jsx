import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import { why } from "@/data/home";

const tints = {
  pink: "bg-[#fde8ee] text-[#e51a4b]",
  green: "bg-[#e6f6ea] text-[#198838]",
  blue: "bg-[#e6f2fb] text-[#1f7ac0]",
  yellow: "bg-[#fdf3d7] text-[#c78a00]",
};

export default function Why() {
  return (
    <section className="bg-cream py-12 xl:py-[76px]">
      <Container className="flex flex-col gap-10 xl:flex-row xl:items-start xl:justify-between xl:gap-8">
        <div className="min-w-0 xl:w-[280px] xl:shrink-0">
          <p className="text-[12px] font-medium tracking-[0.04em] text-accent">{why.eyebrow}</p>
          <h2 className="mt-3 text-[21px] font-medium leading-snug text-ink">{why.title}</h2>
          <p className="mt-4 text-[12px] font-light leading-[1.7] text-ink">{why.text}</p>
          <a href="#about" className="mt-4 inline-flex items-center gap-3 text-[11px] font-medium text-black hover:text-accent">
            {why.link}
            <Icon name="arrowRight" className="h-4 w-4 text-accent" />
          </a>
        </div>

        <div className="grid min-w-0 flex-1 grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 xl:gap-[18px]">
          {why.cards.map((c) => (
            <article
              key={c.title}
              className="min-w-0 rounded-[10px] border border-black/5 bg-white p-5 shadow-[0_2px_12px_rgba(0,0,0,0.06)]"
            >
              <span className={`inline-flex h-10 w-10 items-center justify-center rounded-full ${tints[c.tint]}`}>
                <Icon name={c.icon} className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-[12px] font-semibold text-[#111]">{c.title}</h3>
              <p className="mt-2 text-[12px] font-light leading-[1.55] text-[#111]">{c.text}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
