import type { SiteConfig } from "../config/siteConfig";
import "../index.css";

interface HeroOGProps {
  hero: SiteConfig["hero"];
  about: SiteConfig["about"];
  seo: SiteConfig["seo"];
}

export default function HeroOG({ hero, about, seo}: HeroOGProps) {
  return (
    <section className="relative h-[630px] w-[1200px] overflow-hidden bg-transparent">
      <div className="relative mx-auto grid h-full grid-cols-[55%_45%] items-center px-20">
        {/* Conteúdo */}
        <div className="flex flex-col">
          <div className="inline-flex w-fit items-center rounded-full border border-[#ECE7E1] bg-white/40 px-4 py-2 backdrop-blur-md">
            <span className="font-manrope text-[14px] font-medium uppercase tracking-[0.18em] text-[#7C8B74]">
              {hero.badge}
            </span>
          </div>

          <h1 className="mt-8 max-w-[11ch] font-['DM_Serif_Display'] text-[72px] leading-[1.02] tracking-[-0.04em] text-[#222222]">
            {hero.title.normal}{" "}
            <span className="italic text-[#A98A80]">
              {hero.title.highlight}
            </span>{" "}
            {hero.title.suffix}
          </h1>

          <p className="mt-7 max-w-[520px] font-manrope text-[24px] leading-[1.7] text-[#666666]">
            {hero.subtitle}
          </p>
        </div>

        {/* Foto da Doutora */}
        <div className="relative flex h-full items-center justify-center">
          <div className="absolute h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,.55),transparent_70%)] blur-3xl" />

          <img
            src={about.image}
            alt={seo.author}
            decoding="async"
            fetchPriority="high"
            className="relative z-10 max-h-[560px] object-contain"
          />
        </div>
      </div>
    </section>
  );
}