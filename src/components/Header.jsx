import Link from "next/link";
import Image from "next/image";

/**
 * Header bar: logo + Contact Us. Navigation removed (single-page site).
 * variant:
 *  - "overlay"     : transparent over a dark hero, white Contact Us pill
 *  - "overlayDark" : transparent over a hero, black Contact Us pill
 *  - "solid"       : white bar with dark logo
 *
 * Inside the hero, sizing comes from the hero's CSS variables so the header
 * scales down with the viewport height and never pushes hero content out.
 */
export default function Header({ variant = "overlay" }) {
  const solid = variant === "solid";
  const darkPill = solid || variant === "overlayDark";

  return (
    <header className={solid ? "relative z-30 w-full bg-white" : "relative z-30 w-full"}>
      <div
        className={`mx-auto flex w-full max-w-[1440px] items-center justify-between gap-3 px-5 md:px-10 xl:px-[clamp(64px,7vw,100px)] ${
          solid ? "py-4 xl:py-[30px]" : "py-[var(--header-py,16px)]"
        }`}
      >
        <Link href="/" aria-label="InvestoXpert home" className="shrink-0">
          <Image
            src={solid ? "/images/logo-dark.png" : "/images/logo.png"}
            alt="InvestoXpert"
            width={142}
            height={60}
            priority
            className="h-[var(--header-logo-h,40px)] w-auto md:h-[var(--header-logo-h,48px)] xl:h-[var(--header-logo-h,60px)]"
          />
        </Link>

        <Link
          href="#"
          className={`inline-flex h-[var(--header-pill-h,44px)] shrink-0 items-center justify-center rounded-full px-[var(--header-pill-px,28px)] text-[var(--header-pill-text,15px)] font-medium transition md:h-[var(--header-pill-h,52px)] xl:h-[var(--header-pill-h,68px)] ${
            darkPill
              ? "bg-[#111] text-white hover:bg-black"
              : "bg-white text-[#32353b] hover:bg-white/90"
          }`}
        >
          Contact Us
        </Link>
      </div>
    </header>
  );
}
