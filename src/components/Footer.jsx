import Link from "next/link";
import Image from "next/image";
import { footer } from "@/data/home";

export default function Footer() {
  return (
    <footer className="bg-[#050505] text-white">
      <div className="mx-auto w-full max-w-[1440px] px-5 py-14 md:px-10 xl:px-[80px] xl:py-[80px]">
        <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-[1.2fr_1fr_0.7fr_0.6fr] xl:gap-0">
          <div className="max-w-[330px]">
            <Image
              src="/images/logo.png"
              alt="InvestoXpert"
              width={142}
              height={60}
              className="h-[60px] w-auto"
            />
            <p className="mt-6 text-[16px] font-normal leading-[1.7] text-white">
              {footer.description}
            </p>
          </div>

          <div>
            <h2 className="text-[18px] font-semibold">{footer.contactHeading}</h2>
            <p className="mt-6 max-w-[290px] text-[16px] font-normal leading-[1.5]">{footer.address}</p>
            <p className="mt-5 text-[16px] font-normal">{footer.callLine}</p>
            <p className="mt-4 text-[16px] font-normal">{footer.mailLine}</p>
          </div>

          <nav aria-label="Footer links">
            <h2 className="text-[18px] font-semibold">{footer.linksHeading}</h2>
            <ul className="mt-6 space-y-4">
              {footer.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-[16px] font-normal text-white hover:text-accent">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Resources">
            <h2 className="text-[18px] font-semibold">{footer.resourcesHeading}</h2>
            <ul className="mt-6 space-y-4">
              {footer.resources.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-[16px] font-normal text-white hover:text-accent">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
