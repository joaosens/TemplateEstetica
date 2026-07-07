import * as LucideIcons from "lucide-react";
import { motion } from "framer-motion";
import type { SiteConfig } from "../config/siteConfig";

interface BenefitsProps {
  config: SiteConfig["benefits"];
}

export default function Benefits({ config }: BenefitsProps) {
  return (
    <section className="bg-white py-[120px]">
      <div className="mx-auto max-w-[1280px] px-5 md:px-6 lg:px-8">
        <motion.div
        className="animate-benefitsAnimation mx-auto max-w-3xl text-center"
        >
          <h2 className="font-['DM_Serif_Display'] text-[38px] font-normal leading-tight text-[#222222] md:text-[52px]">
            {config.title}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl font-manrope text-[16px] leading-[1.8] text-[#666666] md:text-[18px]">
            {config.description}
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {config.items.map((item, index) => {
            const Icon =
              LucideIcons[
                item.icon.charAt(0).toUpperCase() + item.icon.slice(1) as keyof typeof LucideIcons
              ] as LucideIcons.LucideIcon;

            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.1,
                  ease: "easeOut",
                }}
                className="flex h-full flex-col rounded-3xl border border-[#ECE7E1] bg-white p-8 shadow-[0_12px_40px_rgba(0,0,0,0.03)] transition-all duration-200 ease-out hover:-translate-y-1 hover:border-[#DDD4CB] hover:shadow-[0_18px_50px_rgba(0,0,0,0.05)]"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F5F2ED]">
                  {Icon && <Icon size={22} className="text-[#7C8B74]" />}
                </div>

                <h3 className="mt-5 font-manrope text-[20px] font-semibold text-[#222222]">
                  {item.title}
                </h3>

                <p className="mt-3 font-manrope text-[16px] leading-[1.7] text-[#666666]">
                  {item.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}