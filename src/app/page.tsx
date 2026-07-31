import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import { Logos } from "@/components/sections/logos";
import { Features } from "@/components/sections/features";
import { Testimonials } from "@/components/sections/testimonials";
import { Pricing } from "@/components/sections/pricing";
import { Faq } from "@/components/sections/faq";
import { Cta } from "@/components/sections/cta";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  description: siteConfig.description,
};

export default function Home() {
  return (
    <>
      <Hero />
      <Logos />
      <Features />
      <Testimonials />
      <Pricing />
      <Faq />
      <Cta />
    </>
  );
}
