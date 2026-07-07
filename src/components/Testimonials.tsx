import { motion } from "framer-motion";
import { Star } from "lucide-react";
import type { SiteConfig } from "../config/siteConfig";

interface TestimonialsProps {
  config: SiteConfig["testimonials"];
}

export default function Testimonials({
  config,
}: TestimonialsProps) {
  return (
    <section className="bg-[#F8F6F2] py-[120px]">
      <div className="mx-auto max-w-[1280px] px-5 md:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="font-['DM_Serif_Display'] text-[38px] font-normal text-[#222222] md:text-[52px]">
            {config.title}
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {config.items.map((testimonial, index) => (
            <motion.article
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                delay: index * 0.1,
              }}
              className="flex h-full flex-col rounded-3xl border border-[#ECE7E1] bg-white p-8 shadow-[0_12px_40px_rgba(0,0,0,0.03)] transition-all duration-200 ease-out hover:-translate-y-1 hover:border-[#DDD4CB] hover:shadow-[0_18px_50px_rgba(0,0,0,0.05)]"
            >
              <div className="flex gap-1">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    fill="#D4AF37"
                    color="#D4AF37"
                  />
                ))}
              </div>

              <p className="mt-5 line-clamp-5 flex-1 font-manrope text-[16px] leading-[1.8] text-[#555555]">
                {testimonial.text}
              </p>

              <div className="mt-7 flex items-center gap-4">

                <div>
                  <h3 className="font-manrope text-[16px] font-semibold text-[#222222]">
                    {testimonial.name}
                  </h3>

                  <p className="font-manrope text-[14px] text-[#888888]">
                    Paciente
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}