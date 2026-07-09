import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { SiteConfig } from "../config/siteConfig";

interface ServicesProps {
  config: SiteConfig["services"];
}

export default function Services({ config }: ServicesProps) {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section className="bg-transparent py-[120px]">
      <div className="mx-auto max-w-[1280px] px-5 md:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="flex items-center justify-center gap-5 font-['DM_Serif_Display'] text-[38px] leading-tight text-[#222222] md:text-[52px]">
          <span className="h-px w-8 bg-[#C8A97E]/50" />
          {config.title}
          <span className="h-px w-8 bg-[#C8A97E]/50" />
          </h2>
        </motion.div>

        <div className="mt-14 flex flex-col gap-5">
          {config.items.map((service, index) => {
            const opened = active === index;

            return (
              <motion.a
                key={service.title}
                href={service.whatsappLink}
                aria-label={config.buttonText}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.08,
                }}
                onMouseEnter={() => setActive(index)}
                onMouseLeave={() => setActive(null)}
                className="group overflow-hidden rounded-[24px] border border-solid border-[rgba(255,255,255,.55)] bg-white/40 backdrop-blur-md p-8 shadow-[0_8px_24px_rgba(34, 28, 22,.045)] transition-all duration-200 ease-out hover:shadow-[0_8px_24px_rgba(34,28,22,.045)]"
              >
                <div className="flex items-center justify-between gap-6">
                  <h3 className="font-manrope text-[22px] font-semibold text-[#222222] md:text-[24px]">
                    {service.title}
                  </h3>

                  <ArrowUpRight
                    size={22}
                    className="text-[#7C8B74] transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </div>

                <AnimatePresence initial={false}>
                  {opened && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{
                        height: "auto",
                        opacity: 1,
                      }}
                      exit={{
                        height: 0,
                        opacity: 0,
                      }}
                      transition={{
                        duration: 0.22,
                        ease: "easeInOut",
                      }}
                      className="overflow-hidden"
                    >
                      <p className="mt-6 max-w-3xl font-manrope text-[16px] leading-[1.8] text-[#666666]">
                        {service.description}
                      </p>

                      <div className="mt-6 flex items-center gap-2 font-manrope text-[15px] font-medium text-[#7C8B74]">
                        <span>Agendar</span>

                        <ArrowUpRight size={18} />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}