import { motion } from "framer-motion";
import {
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import type { SiteConfig } from "../config/siteConfig";

interface AboutProps {
  config: SiteConfig["about"];
}

const DIFFERENTIALS = [
  {
    icon: HeartHandshake,
    title: "Atendimento Humanizado",
    description:
      "Cada paciente é atendido com atenção, acolhimento e respeito às suas necessidades.",
  },
  {
    icon: ShieldCheck,
    title: "Segurança em Primeiro Lugar",
    description:
      "Protocolos modernos e procedimentos realizados com responsabilidade.",
  },
  {
    icon: Sparkles,
    title: "Resultados Naturais",
    description:
      "Tratamentos pensados para valorizar sua beleza sem exageros.",
  },
  {
    icon: Stethoscope,
    title: "Avaliação Individual",
    description:
      "Cada plano é desenvolvido de acordo com seus objetivos e características.",
  },
];

export default function About({ config }: AboutProps) {
  return (
    <section className="bg-transparent py-[120px]">
      <div className="mx-auto grid max-w-[1280px] items-center gap-14 px-5 md:px-6 lg:grid-cols-[45%_55%] lg:gap-24 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        >
          <img
            src={config.image}
            alt={config.title}
            loading="lazy"
            decoding="async"
            className="aspect-[4/5] w-full rounded-[28px] object-cover shadow-[0_20px_50px_rgba(0,0,0,.05)] transition duration-200 hover:scale-[1.01] hover:brightness-[1.03]"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="font-['DM_Serif_Display'] text-[38px] leading-[1.1] text-[#222222] md:text-[52px] p-4">
            {config.title}
          </h2>

          <p className="mt-6 font-manrope text-[16px] leading-[1.8] text-[#666666] md:text-[18px]">
            {config.description}
          </p>

          <div className="mt-9 space-y-6">
            {DIFFERENTIALS.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.7,
                    delay: index * 0.1,
                  }}
                  className="flex items-start gap-4"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F5F2ED] transition duration-200 hover:bg-[#EEE8E0]">
                    <Icon
                      size={22}
                      className="text-[#7C8B74]"
                    />
                  </div>

                  <div>
                    <h3 className="font-manrope text-[18px] font-semibold text-[#222222]">
                      {item.title}
                    </h3>

                    <p className="mt-2 font-manrope text-[15px] leading-[1.7] text-[#666666]">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}