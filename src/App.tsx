// src/App.tsx
import { siteConfig } from "./config/siteConfig";
import PageHead from "./components/PageHead";
import Hero from "./components/Hero";
import Services from "./components/Services";
import BeforeAfter from "./components/BeforeAfter"; 
import AppBackground from "./components/Background";
import About from "./components/About";
import FAQ from "./components/FAQ";
import Testimonials from "./components/Testimonials";
import FinalCTA from "./components/CTAFinal";

export default function App() {
  return (
    <>
      <PageHead config={siteConfig.seo} />
      <AppBackground />
      <Hero hero={siteConfig.hero} benefits={siteConfig.benefits} />
      <Services config={siteConfig.services} />
      <BeforeAfter config={siteConfig.beforeAfter} />
      <About config={siteConfig.about} />
      <Testimonials config={siteConfig.testimonials} />
      <FAQ config={siteConfig.faq} />
      <FinalCTA config={siteConfig.ctaFinal} hero={siteConfig.hero} seo={siteConfig.seo} />
    </>
  );
}