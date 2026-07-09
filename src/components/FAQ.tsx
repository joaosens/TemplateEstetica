import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import type { SiteConfig } from "../config/siteConfig";

interface FAQProps {
  config: SiteConfig["faq"];
}

export default function FAQ({ config }: FAQProps) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-transparent py-[120px]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-[900px] px-5 md:px-6 lg:px-8"
      >
        <div className="text-center">
          <h2 className="flex items-center justify-center gap-5 font-['DM_Serif_Display'] text-[38px] font-normal text-[#222222] md:text-[52px]">
          <span className="h-px w-8 bg-[#C8A97E]/50" />
          {config.title}
          <span className="h-px w-8 bg-[#C8A97E]/50" />
          </h2>
        </div>

        <div className="mt-12 space-y-4">
          {config.items.map((item, index) => {
            const isOpen = open === index;

            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-[20px] border border-solid border-[rgba(255,255,255,.55)] bg-white/40 backdrop-blur-md transition-all duration-200 hover:bg-[#FCEAF6]"
              >
                <button
                  type="button"
                  aria-label={item.question}
                  onClick={() =>
                    setOpen(isOpen ? null : index)
                  }
                  className="flex w-full cursor-pointer items-center justify-between p-6 text-left"
                >
                  <span className="font-manrope text-[17px] font-semibold text-[#222222] md:text-[18px]">
                    {item.question}
                  </span>

                  <ChevronDown
                    size={22}
                    className={`text-[#555555] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{
                        height: "auto",
                        opacity: 1,
                      }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        duration: 0.25,
                        ease: "easeInOut",
                      }}
                    >
                      <div className="px-6 pb-6">
                        <p className="font-manrope text-[15px] leading-[1.8] text-[#666666] md:text-[16px]">
                          {item.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}