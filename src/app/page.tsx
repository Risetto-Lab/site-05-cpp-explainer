import SiteHeader from "@/components/SiteHeader";
import Hero from "@/components/Hero";
import StageScroller from "@/components/StageScroller";
import WhoNeedsOne from "@/components/WhoNeedsOne";
import CommonMistakes from "@/components/CommonMistakes";
import Cta from "@/components/Cta";
import SiteFooter from "@/components/SiteFooter";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <StageScroller />
        <WhoNeedsOne />
        <CommonMistakes />
        <Cta />
      </main>
      <SiteFooter />
    </>
  );
}
