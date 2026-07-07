import { motion } from "framer-motion";
import * as LucideIcons from "lucide-react";
import type { SiteConfig } from "../config/siteConfig";
import "../index.css";

interface HeroProps {
  hero: SiteConfig["hero"];
  benefits: SiteConfig["benefits"];
}

export default function Hero({ hero, benefits }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[#F8F6F2]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.96),rgba(248,246,242,1)_72%)]" />

      <div className="relative mx-auto grid min-h-[90vh] max-w-[1280px] items-center gap-16 px-5 py-[140px] md:px-6 lg:grid-cols-[58%_42%] lg:gap-24 lg:px-8">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <motion.div
            className="animate-fadeUp inline-flex items-center rounded-full border border-[#ECE7E1] bg-white px-4 py-2"
            style={
              {
                "--duration": "0.7s",
                "--delay": "0s",
              } as React.CSSProperties
            }
          >
            <span className="font-manrope text-[13px] font-medium uppercase tracking-[0.18em] text-[#7C8B74]">
              ESTÉTICA AVANÇADA
            </span>
          </motion.div>

          <motion.h1
            className="animate-fadeUp mt-8 max-w-[12ch] font-['DM_Serif_Display'] text-[40px] leading-[1.05] tracking-[-0.03em] text-[#222222] md:text-[56px] lg:text-[68px]"
            style={
              {
                "--duration": "0.7s",
                "--delay": "0.1s",
              } as React.CSSProperties
            }
          >
            {hero.title.normal}{" "}
            <span className="italic text-[#A98A80]">
              {hero.title.highlight}
            </span>{" "}
            {hero.title.suffix}
          </motion.h1>

          <motion.p
            className="animate-fadeUp mt-6 max-w-[560px] font-manrope text-[18px] leading-[1.8] text-[#666666]"
            style={
              {
                "--duration": "0.7s",
                "--delay": "0.2s",
              } as React.CSSProperties
            }
          >
            {hero.subtitle}
          </motion.p>

          <motion.a
            href={hero.whatsappLink}
            aria-label={hero.ctaText}
            className="animate-fadeUp mt-10 inline-flex h-[60px] items-center justify-center rounded-[18px] bg-[#7C8B74] px-10 font-manrope text-[17px] font-semibold text-white transition-all duration-200 ease-out hover:scale-[1.02] hover:brightness-105 hover:shadow-md active:scale-[0.98]"
            style={
              {
                "--duration": "0.7s",
                "--delay": "0.3s",
              } as React.CSSProperties
            }
          >
            {hero.ctaText}
          </motion.a>
        </div>

        <motion.div
          className="animate-fadeUp flex flex-col gap-4"
          style={
            {
              "--duration": "0.7s",
              "--delay": "0.35s",
            } as React.CSSProperties
          }
        >
          {benefits.items.map((item) => {
            const Icon =
              LucideIcons[
                item.icon.charAt(0).toUpperCase() +
                  item.icon.slice(1) as keyof typeof LucideIcons
              ] as LucideIcons.LucideIcon;

            return (
              <article
                key={item.title}
                className="rounded-[24px] border border-[#ECE7E1] bg-white p-6 shadow-[0_12px_40px_rgba(0,0,0,0.03)] transition-all duration-200 ease-out hover:-translate-y-1 hover:border-[#DDD4CB] hover:shadow-[0_18px_50px_rgba(0,0,0,0.05)]"
              >
                <div className="flex items-start gap-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F5F2ED]">
                    <Icon
                      size={22}
                      className="text-[#7C8B74]"
                    />
                  </div>

                  <div>
                    <h3 className="font-manrope text-[20px] font-semibold text-[#222222]">
                      {item.title}
                    </h3>

                    <p className="mt-2 font-manrope text-[16px] leading-[1.7] text-[#666666]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}