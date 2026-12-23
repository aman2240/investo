import Image from "next/image";
import Hero from "@/components/home/Hero";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import ExploreMarket from "@/components/home/ExploreMarket";
import Insights from "@/components/home/Insights";
import Awards from "@/components/home/Awards";
import ConsultationBand from "@/components/home/ConsultationBand";
import Why from "@/components/home/Why";
import Presence from "@/components/home/Presence";
import Stories from "@/components/home/Stories";
import PastEvents from "@/components/home/PastEvents";
import Journey from "@/components/home/Journey";
import StandFor from "@/components/home/StandFor";
import DreamBand from "@/components/home/DreamBand";
import FaqConversation from "@/components/home/FaqConversation";
import Footer from "@/components/Footer";
import { trusted } from "@/data/home";

function TrustedStrip() {
  return (
    <section aria-label={trusted.note} className="bg-[#f7f8f8]">
      <div className="mx-auto w-full max-w-[1440px] overflow-x-auto px-4 py-2 no-scrollbar">
        <Image
          src={trusted.stripImage}
          alt="Our trusted developers: Purav Olympia, M3M, Lodha, DLF, Sobha Realty, Omaxe, Emaar India and 50+ more"
          width={1441}
          height={120}
          className="h-auto w-full min-w-[640px] sm:min-w-[860px]"
        />
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <main id="about">
        <TrustedStrip />
        <FeaturedProjects />
        <ExploreMarket />
        <Insights />
        <Awards />
        <ConsultationBand />
        <Why />
        <Presence />
        <Stories />
        <PastEvents />
        <Journey />
        <StandFor />
        <DreamBand />
        <FaqConversation />
      </main>
      <Footer />
    </>
  );
}
