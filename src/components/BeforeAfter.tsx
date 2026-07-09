import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronsLeftRight } from "lucide-react";
import type { SiteConfig } from "../config/siteConfig";

interface BeforeAfterProps {
  config: SiteConfig["beforeAfter"];
}

interface SliderProps {
  before: {
    image: string;
    alt: string;
  };
  after: {
    image: string;
    alt: string;
  };
}

function BeforeAfterSlider({ before, after }: SliderProps) {
  const [position, setPosition] = useState(50);

  const handleMove = (
    e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>
  ) => {
    const rect = e.currentTarget.getBoundingClientRect();

    const clientX =
      "touches" in e ? e.touches[0].clientX : e.clientX;

    const x = clientX - rect.left;

    const percentage = Math.min(100, Math.max(0, (x / rect.width) * 100));

    setPosition(percentage);
  };

  return (
    <div
      className="relative aspect-[4/5] overflow-hidden rounded-[28px] select-none md:aspect-[4/5] aspect-square"
      onMouseMove={(e) => {
        if (e.buttons === 1) handleMove(e);
      }}
      onClick={handleMove}
      onTouchMove={handleMove}
    >
      <img
        src={after.image}
        alt={after.alt}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover transition duration-200 hover:brightness-[1.03]"
      />

      <div
        className="absolute inset-y-0 left-0 overflow-hidden"
        style={{ width: `${position}%` }}
      >
        <img
          src={before.image}
          alt={before.alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition duration-200 hover:brightness-[1.03]"
        />
      </div>

      <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-2 text-xs font-semibold tracking-wide">
        ANTES
      </span>

      <span className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-2 text-xs font-semibold tracking-wide">
        DEPOIS
      </span>

      <div
        className="absolute top-0 bottom-0 w-[2px] bg-white shadow"
        style={{ left: `${position}%`, transform: "translateX(-50%)" }}
      >
        <motion.div
          initial={{ x: 0 }}
          whileInView={{ x: [-20, 20, 0] }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white/90 bg-white shadow-lg cursor-ew-resize"
        >
          <ChevronsLeftRight
            size={18}
            className="text-[#555555]"
          />
        </motion.div>
      </div>
    </div>
  );
}

export default function BeforeAfter({
  config,
}: BeforeAfterProps) {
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
          <h2 className="flex items-center justify-center gap-5 font-['DM_Serif_Display'] text-[38px] font-normal text-[#222222] md:text-[52px]">
          <span className="h-px w-8 bg-[#C8A97E]/50" />
          {config.title}
          <span className="h-px w-8 bg-[#C8A97E]/50" />
          </h2>

          <p className="mt-5 font-manrope text-[16px] leading-[1.8] text-[#666666] md:text-[18px]">
            {config.description}
          </p>
        </motion.div>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {config.items.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                delay: index * 0.12,
              }}
              className="overflow-hidden rounded-[28px] border border-solid border-[rgba(255,255,255,.55)] bg-white/40 backdrop-blur-md shadow-[0_8px_24px_rgba(34, 28, 22,.045)] "
            >
              <BeforeAfterSlider
                before={item.before}
                after={item.after}
              />

              <div className="p-8">
                <h3 className="font-manrope text-[22px] font-semibold text-[#222222]">
                  {item.title}
                </h3>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}