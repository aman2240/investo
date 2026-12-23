"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Header from "@/components/Header";
import Icon from "@/components/ui/Icon";
import { hero } from "@/data/home";

const SLIDE_MS = 6000;
const FADE_MS = 1000;

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [tab, setTab] = useState(hero.tabs[0]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (reduced) return;
    let paused = false;
    const onVis = () => {
      paused = document.hidden;
    };
    document.addEventListener("visibilitychange", onVis);
    const id = setInterval(() => {
      if (!paused) setIndex((i) => (i + 1) % hero.slides.length);
    }, SLIDE_MS);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [reduced]);

  return (
    <section
      className="hero relative isolate flex flex-col bg-black"
      aria-roledescription="carousel"
      aria-label="InvestoXpert highlights"
    >
      {/* Background slides */}
      <div className="absolute inset-0 -z-10">
        {hero.slides.map((src, i) => (
          <div
            key={src}
            className={`absolute inset-0 transition-opacity ease-in-out ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
            style={{ transitionDuration: reduced ? "0ms" : `${FADE_MS}ms` }}
            aria-hidden={i !== index}
          >
            <Image
              src={src}
              alt=""
              fill
              priority={i === 0}
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#000_0%,rgba(0,0,0,0.9)_5%,rgba(0,0,0,0.75)_11%,rgba(0,0,0,0.5)_22%,rgba(0,0,0,0.2)_42%,rgba(0,0,0,0)_60%)]" />
      </div>

      <Header variant="overlay" />

      <div className="hero-inner mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-[var(--gutter)] pb-[var(--hero-pb)] pt-[var(--hero-pt)]">
        <p className="hero-eyebrow font-medium uppercase tracking-[0.02em] text-white">
          {hero.eyebrow}
        </p>
        <h1 className="font-bold text-white">
          <span className="hero-title-1 block">{hero.headingLine1}</span>
          <span className="hero-title-2 block">
            <span className="text-accent">{hero.headingLine2.accent}</span>
            {hero.headingLine2.rest}
          </span>
        </h1>
        <p className="hero-copy max-w-[720px] font-normal text-white">{hero.paragraph}</p>
        <br />
        <br />
        <br />
        {/* Search widget */}
        <div className="hero-search relative z-20 w-full min-w-0">
          <div role="tablist" aria-label="Search type" className="flex w-full">
            {hero.tabs.map((t) => {
              const active = t === tab;
              return (
                <button
                  key={t}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(t)}
                  className={`hero-tab flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-t-[10px] border border-b-0 border-white/25 font-medium backdrop-blur-md transition ${
                    active
                      ? "bg-white/25 text-white"
                      : "bg-black/35 text-white/75 hover:bg-black/25"
                  }`}
                >
                  <span className="truncate">{t}</span>
                  {t === "AI" && <Icon name="sparkle" className="h-3.5 w-3.5 shrink-0 xl:h-6 xl:w-6" />}
                </button>
              );
            })}
          </div>

          <div className="hero-panel rounded-b-[14px] rounded-tr-[14px] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.25)]">
            <div className="hero-fields">
              <div className="hero-field">
                <label htmlFor="hero-type" className="hero-label block font-medium text-ink-2">
                  Type
                </label>
                <div className="relative mt-1 min-w-0">
                  <select
                    id="hero-type"
                    defaultValue={hero.types[0]}
                    className="hero-select w-full min-w-0 appearance-none truncate bg-transparent pr-7 font-medium text-[#1f2228] outline-none"
                  >
                    {hero.types.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                  <Icon
                    name="chevronDown"
                    className="pointer-events-none absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 text-[#111] xl:h-5 xl:w-5"
                  />
                </div>
              </div>

              <div className="hero-field hero-field--where">
                <label htmlFor="hero-where" className="hero-label block font-medium text-ink-2">
                  {hero.whereLabel}
                </label>
                <div className="mt-1 flex min-w-0 items-center gap-2">
                  <Icon name="search" className="h-4 w-4 shrink-0 text-[#6b6b6b] xl:h-5 xl:w-5" />
                  <input
                    id="hero-where"
                    type="text"
                    placeholder={hero.wherePlaceholder}
                    className="hero-input min-w-0 flex-1 bg-transparent font-normal text-[#111] outline-none placeholder:text-[#9a9a9a]"
                  />
                  <Icon name="sparkle" className="hidden h-5 w-5 shrink-0 text-[#b9b9b9] xl:block" />
                </div>
              </div>

              <div className="hero-cta-wrap">
                <button
                  type="button"
                  className="hero-cta w-full rounded-[8px] bg-accent font-medium text-white transition hover:bg-[#c9143f]"
                >
                  {hero.button}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
