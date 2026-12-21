import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import MobileBookingBar from "@/components/MobileBookingBar";
import RevealObserver from "@/components/RevealObserver";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Myopia from "@/components/sections/Myopia";
import Eyewear from "@/components/sections/Eyewear";
import Team from "@/components/sections/Team";
import Reviews from "@/components/sections/Reviews";
import Faq from "@/components/sections/Faq";
import JsonLd from "@/components/JsonLd";
import { webPageGraph } from "@/lib/schema";
import { pageMetadata, seo } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(seo.home);

export default function Home() {
  return (
    <div id="top" className="page">
      <JsonLd graph={webPageGraph(seo.home)} />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Services />
        <Eyewear />
        <About />
        <Myopia />
        <Team />
        <Reviews />
        <Faq />
      </main>
      <SiteFooter />
      <MobileBookingBar />
      <RevealObserver />
    </div>
  );
}
