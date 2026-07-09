import { motion } from "framer-motion";
import type { SiteConfig } from "../config/siteConfig";
import { Phone, Mail } from "lucide-react";
import { FaInstagram } from "react-icons/fa";

interface FinalCTAProps {
  config: SiteConfig["ctaFinal"];
  hero: SiteConfig["hero"];
  seo: SiteConfig["seo"];
}

export default function FinalCTA({
  config,
  hero,
  seo
}: FinalCTAProps) {
  return (
    <section className="relative overflow-hidden bg-transparent py-[140px]">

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
          className="mt-9 flex h-[60px] w-full items-center justify-center rounded-[18px] bg-[#7C8B74] px-10 font-manrope text-[17px] font-semibold text-white transition-all duration-200 ease-out hover:scale-[1.07] hover:brightness-105 hover:shadow-md active:scale-[0.98] md:w-auto"
        >
          {config.buttonText}
        </motion.a>
      </div>

      <footer className="relative mt-24 border-t border-[#E9E2D9] bg-transparent">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-12 px-5 py-14 md:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-15 font-manrope text-[15px] text-[#666666]">
            <a
              href={`tel:${config.contacts.phone}`}
              aria-label={config.buttonPhone}
              className="flex items-center gap-2 transition-colors hover:text-[#7C8B74]"
            >
              <Phone size={16} />
              {config.contacts.phone}
            </a>

            <a
              href={config.contacts.instagram}
              aria-label={config.buttonInstagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 transition-colors hover:text-[#7C8B74]"
            >
              <FaInstagram size={16} />
              Instagram
            </a>

            <a
              href={`mailto:${config.contacts.email}`}
              aria-label={config.buttonMail}
              className="flex items-center gap-2 transition-colors hover:text-[#7C8B74]"
            >
              <Mail size={16} />
              {config.contacts.email}
            </a>
          </div>

          <div className="h-px w-full bg-[#ECE5DC]" />

          <p className="text-center font-manrope text-[14px] text-[#8A8A8A]">
            © {new Date().getFullYear()} {seo.author}. Todos os
            direitos reservados.
          </p>
          <div className="mt-4 flex items-center justify-center gap-1 text-[10px] font-manrope text-[#8A8A8A]">
          <span>Designed & Developed by</span>
          <a
            href={config.developer}
            aria-label={config.buttonDeveloper}
            className="transition-colors hover:text-[#7C8B74]">
            SENS STUDIO
          </a>
          </div>
          </div>
      </footer>
    </section>
  );
}