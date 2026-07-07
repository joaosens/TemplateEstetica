import { motion } from "framer-motion";
import type { SiteConfig } from "../config/siteConfig";

interface FinalCTAProps {
  config: SiteConfig["ctaFinal"];
  hero: SiteConfig["hero"];
}

export default function FinalCTA({
  config,
  hero,
}: FinalCTAProps) {
  return (
    <section className="relative overflow-hidden bg-[#F8F6F2] py-[140px]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,.95),rgba(248,246,242,1)_70%)]" />

      <div className="relative mx-auto flex max-w-[900px] flex-col items-center px-5 text-center md:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="font-['DM_Serif_Display'] text-[38px] leading-[1.1] text-[#222222] md:text-[52px]"
        >
          {config.title}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-6 max-w-[620px] font-manrope text-[16px] leading-[1.8] text-[#666666] md:text-[18px]"
        >
          {config.description}
        </motion.p>

        <motion.a
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          href={hero.whatsappLink}
          aria-label={config.buttonText}
          className="mt-9 flex h-[60px] w-full items-center justify-center rounded-[18px] bg-[#7C8B74] px-10 font-manrope text-[17px] font-semibold text-white transition-all duration-200 ease-out hover:scale-[1.02] hover:brightness-105 hover:shadow-md active:scale-[0.98] md:w-auto"
        >
          {config.buttonText}
        </motion.a>
      </div>
    </section>
  );
}