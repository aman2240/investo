"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { featured } from "@/data/home";
import Container from "@/components/ui/Container";

export default function FeaturedProjects() {
  const [tab, setTab] = useState(featured.tabs[0]);

  return (
    <section className="bg-white pb-10 pt-14 xl:pb-14 xl:pt-[90px]">
      <Container>
        <div className="flex flex-col gap-6 xl:flex-row xl:items-start xl:justify-between">
          <div>
            <p className="text-[15px] font-medium text-accent">{featured.eyebrow}</p>
            <h2 className="mt-1 flex items-center gap-2 text-[22px] font-medium text-ink xl:text-[24px]">
              {featured.title}
              <Icon name="chevronDown" className="h-4 w-4 text-accent" strokeWidth={2.4} />
            </h2>
            <p className="mt-1 text-[12px] font-medium text-[#a7a7a7]">{featured.sub}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2 xl:pt-6">
            {featured.tabs.map((t) => {
              const active = t === tab;
              return (
                <button
                  key={t}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setTab(t)}
                  className={`h-7 rounded-[6px] px-3 text-[11px] font-medium transition xl:px-4 xl:text-[12px] ${
                    active
                      ? "bg-accent text-white"
                      : "border border-[#e6e6e6] bg-white text-[#111] hover:border-accent/40"
                  }`}
                >
                  {t}
                </button>
              );
            })}
            <Link
              href="#"
              className="ml-1 inline-flex items-center gap-2 text-[12px] font-medium text-accent hover:underline xl:ml-4"
            >
              {featured.viewAll}
              <Icon name="arrowRight" className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="mt-7 grid gap-x-[25px] gap-y-7 sm:grid-cols-2 xl:grid-cols-4">
          {featured.projects.map((p) => (
            <article
              key={p.title}
              className="flex min-w-0 flex-col overflow-hidden rounded-[10px] border border-black/5 bg-white shadow-[0_10px_28px_rgba(0,0,0,0.10)]"
            >
              <div className="relative h-[150px] w-full xl:h-[126px]">
                <Image src={p.image} alt={p.title} fill sizes="(min-width:1280px) 256px, (min-width:640px) 50vw, 100vw" className="object-cover" />
                <span className="absolute left-3 top-3 rounded-full bg-[#fdf3d7] px-3 py-1 text-[10px] font-medium text-[#4d402d]">
                  {p.tag}
                </span>
                <button
                  type="button"
                  aria-label={`Save ${p.title}`}
                  className="absolute right-3 top-3 inline-flex h-7 w-7 items-center justify-center rounded-full bg-white text-accent shadow-sm"
                >
                  <Icon name="heart" className="h-4 w-4" />
                </button>
              </div>

              <div className="flex flex-1 flex-col px-4 pb-3 pt-3">
                <h3 className="text-[16px] font-medium leading-snug text-[#222]">{p.title}</h3>
                <p className="mt-1 text-[12px] font-medium text-muted">{p.location}</p>
                <p className="mt-2 text-[16px] font-medium text-[#222]">
                  {p.price} <span className="ml-1 text-[12px] font-medium text-muted">Onwards</span>
                </p>
                <p className="mt-1 text-[11px] font-medium text-muted">{p.bhk}</p>
                <div className="mt-1 flex flex-wrap items-center justify-between gap-1.5">
                  <span className="min-w-0 text-[11px] font-medium text-muted">{p.procession}</span>
                  <span className="whitespace-nowrap rounded-full bg-[#eaf6ec] px-2 py-[2px] text-[9px] font-medium text-[#198838]">
                    {p.score}
                  </span>
                </div>

                <Link
                  href="#"
                  className="mt-4 inline-flex h-[30px] items-center justify-between rounded-[6px] bg-[#9a9a9a] px-4 text-[11px] font-medium text-white transition hover:bg-accent"
                >
                  View Details
                  <Icon name="arrowRight" className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
