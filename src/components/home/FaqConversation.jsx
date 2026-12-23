"use client";

import { useState } from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import { faq } from "@/data/home";

export default function FaqConversation() {
  const [open, setOpen] = useState(null);

  const titleParts = faq.title.split(faq.accent);

  return (
    <section className="bg-white">
      <div className="grid xl:grid-cols-2">
        <div className="min-w-0 px-5 pb-8 pt-12 md:px-10 xl:py-[70px] xl:pl-[clamp(48px,7vw,120px)] xl:pr-[clamp(32px,5vw,80px)]">
          <p className="flex items-center gap-2 text-[14px] font-semibold text-accent">
            <span aria-hidden="true" className="h-px w-5 bg-accent" />
            {faq.eyebrow}
          </p>
          <h2 className="mt-5 text-[34px] font-semibold leading-[1.2] text-[#111] md:text-[44px] xl:text-[48px]">
            {titleParts[0]}
            <span className="text-accent">{faq.accent}</span>
            {titleParts[1]}
          </h2>
          <p className="mt-5 max-w-[540px] text-[15px] font-light leading-[1.7] text-black xl:text-[16px]">{faq.text}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            {faq.buttons.map((b) => (
              <a
                key={b.label}
                href="#contact"
                className={`inline-flex h-12 items-center gap-2 rounded-[6px] px-5 text-[12px] font-medium tracking-[0.02em] text-white transition ${
                  b.primary ? "bg-accent hover:bg-[#c9143f]" : "bg-[#8c8c8c] hover:bg-[#7a7a7a]"
                }`}
              >
                <Icon name={b.icon} className="h-3.5 w-3.5" />
                {b.label}
                {b.primary && <Icon name="arrowRight" className="h-3.5 w-3.5" />}
              </a>
            ))}
          </div>
        </div>

        <div className="relative min-h-[300px] xl:min-h-[520px]">
          <Image src={faq.image} alt="InvestoXpert advisors in a consultation" fill sizes="(min-width:1280px) 50vw, 100vw" className="object-cover" />
        </div>
      </div>

      <Container className="pb-12 xl:pb-[70px]">
        <div className="grid gap-8 rounded-[12px] bg-[#fdf4f6] p-6 shadow-[0_6px_24px_rgba(0,0,0,0.05)] xl:grid-cols-[minmax(0,360px)_minmax(0,1fr)] xl:items-center xl:gap-10 xl:p-8">
          <div className="flex min-w-0 items-start gap-5">
            <span className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-accent text-accent">
              <Icon name="question" className="h-8 w-8" strokeWidth={2} />
            </span>
            <div>
              <h3 className="text-[19px] font-medium text-black">{faq.stillTitle}</h3>
              <p className="mt-2 max-w-[260px] text-[12px] font-light leading-[1.6] text-black">{faq.stillText}</p>
              <a href="#contact" className="mt-3 inline-flex items-center gap-2 text-[13px] font-medium text-accent hover:underline">
                {faq.stillLink}
                <Icon name="arrowRight" className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <ul className="min-w-0 divide-y divide-[#ecd9de]">
            {faq.items.map((it, i) => {
              const isOpen = open === i;
              return (
                <li key={it.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 py-4 text-left text-[15px] font-light text-black xl:text-[16px]"
                  >
                    <span>{it.q}</span>
                    <span className="text-[18px] font-medium leading-none text-accent" aria-hidden="true">
                      {isOpen ? "\u2212" : "+"}
                    </span>
                  </button>
                  {isOpen && (
                    <p id={`faq-panel-${i}`} className="pb-4 pr-8 text-[13px] font-light leading-[1.7] text-[#444]">
                      {it.a}
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}
