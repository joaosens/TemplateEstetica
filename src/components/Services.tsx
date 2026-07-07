import { motion } from "framer-motion";
import type { SiteConfig } from "../config/siteConfig";

interface ServicesProps {
  config: SiteConfig["services"];
}

export default function Services({ config }: ServicesProps) {
  return (
    <section className="bg-white py-[120px]">
      <div className="mx-auto max-w-[1280px] px-5 md:px-6 lg:px-8">
        <motion.div
        className="animate-fadeUp mx-auto max-w-3xl text-center" style={{ "--duration": "0.7s", "--delay": "0s" } as React.CSSProperties}
        >
          <h2 className="font-['DM_Serif_Display'] text-[38px] font-normal leading-tight text-[#222222] md:text-[52px]">
            {config.title}
          </h2>
        </motion.div>

        <div className="mt-14 space-y-16 lg:mt-[56px] lg:space-y-[120px]">
          {config.items.map((service, index) => {
            const reverse = index % 2 !== 0;

            return (
              <div
                key={service.title}
                className={`animate-fadeImage grid items-center gap-10 lg:gap-24 ${
                  reverse
                    ? "lg:grid-cols-[45%_55%]"
                    : "lg:grid-cols-[55%_45%]"
                }`}
                style={{ "--delay": `${index * 0.1}s` } as React.CSSProperties}
              >
                <motion.div
                  className={`animate-fadeImage ${reverse ? "lg:order-2" : ""}`}
                  style={{ "--delay": `${index * 0.1}s` } as React.CSSProperties}
                >
                  <div className="aspect-[4/5] w-full rounded-[28px] bg-[#F8F6F2]" />
                </motion.div>

                <motion.div
                  className={`animate-fadeUp ${reverse ? "lg:order-1" : ""}`}
                  style={{ "--delay": `${index * 0.1}s` } as React.CSSProperties}
                >
                  <h3 className="font-manrope text-[22px] font-semibold text-[#222222] md:text-[24px]">
                    {service.title}
                  </h3>

                  <p className="mt-5 max-w-xl font-manrope text-[16px] leading-[1.8] text-[#666666]">
                    {service.description}
                  </p>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}