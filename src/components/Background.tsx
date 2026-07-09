import { motion, useScroll, useTransform } from "framer-motion";

const transition = (duration: number) => ({
  duration,
  repeat: Infinity,
  repeatType: "mirror" as const,
  ease: "linear" as const,
});

export default function AppBackground() {
  const { scrollYProgress } = useScroll();

  const pageColor = useTransform(
    scrollYProgress,
    [0, 0.2, 0.4, 0.65, 0.85, 1],
    [
      "#F8F6F2", // Hero
      "#FBF7F2", // Services
      "#FCF8F3", // Before/After
      "#FAF8F5", // About
      "#F7F8F4", // FAQ
      "#F3F7F1", // CTA
    ]
  );

  const blob1 = useTransform(
    scrollYProgress,
    [0, 0.2, 0.4, 0.65, 0.85, 1],
    [
      "rgba(255,184,214,.55)",
      "rgba(255,212,188,.52)",
      "rgba(248,223,188,.48)",
      "rgba(255,246,234,.45)",
      "rgba(226,236,222,.45)",
      "rgba(194,221,193,.46)",
    ]
  );

  const blob2 = useTransform(
    scrollYProgress,
    [0, 0.2, 0.4, 0.65, 0.85, 1],
    [
      "rgba(245,205,220,.50)",
      "rgba(255,225,205,.48)",
      "rgba(250,234,205,.46)",
      "rgba(255,248,242,.42)",
      "rgba(232,239,228,.42)",
      "rgba(206,229,205,.42)",
    ]
  );

  const blob3 = useTransform(
    scrollYProgress,
    [0, 0.2, 0.4, 0.65, 0.85, 1],
    [
      "rgba(255,223,198,.48)",
      "rgba(248,228,198,.46)",
      "rgba(242,232,205,.44)",
      "rgba(255,248,242,.40)",
      "rgba(235,241,232,.40)",
      "rgba(220,235,220,.40)",
    ]
  );

  const blob4 = useTransform(
    scrollYProgress,
    [0, 0.2, 0.4, 0.65, 0.85, 1],
    [
      "rgba(255,248,242,.42)",
      "rgba(255,245,236,.40)",
      "rgba(250,244,232,.38)",
      "rgba(252,249,244,.38)",
      "rgba(239,245,236,.38)",
      "rgba(228,241,227,.38)",
    ]
  );

  return (
    <motion.div
      style={{ backgroundColor: pageColor }}
      className="pointer-events-none fixed inset-0 -z-50 overflow-hidden"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 15% 10%, rgba(255,255,255,.92) 0%, rgba(255,248,245,.45) 28%, transparent 72%)",
        }}
      />

      <motion.div
        animate={{
          x: [0, 40, -25, 0],
          y: [0, -30, 20, 0],
          rotate: [0, 4, -3, 0],
          scale: [1, 1.05, 0.98, 1],
          borderRadius: [
            "58% 42% 55% 45% / 42% 58% 44% 56%",
            "48% 52% 40% 60% / 54% 46% 58% 42%",
            "62% 38% 60% 40% / 48% 60% 40% 52%",
            "58% 42% 55% 45% / 42% 58% 44% 56%",
          ],
        }}
        transition={transition(30)}
        className="absolute -left-72 -top-52 h-[900px] w-[900px]"
        style={{
          backgroundColor: blob1,
          filter: "blur(130px)",
        }}
      />

      <motion.div
        animate={{
          x: [0, -35, 30, 0],
          y: [0, 35, -25, 0],
          rotate: [0, -5, 3, 0],
          scale: [1, 0.96, 1.04, 1],
          borderRadius: [
            "42% 58% 50% 50% / 55% 45% 55% 45%",
            "60% 40% 44% 56% / 46% 54% 40% 60%",
            "48% 52% 62% 38% / 60% 40% 48% 52%",
            "42% 58% 50% 50% / 55% 45% 55% 45%",
          ],
        }}
        transition={transition(60)}
        className="absolute right-[-260px] top-[5%] h-[850px] w-[850px]"
        style={{
          backgroundColor: blob2,
          filter: "blur(120px)",
        }}
      />

      <motion.div
        animate={{
          x: [0, 30, -35, 0],
          y: [0, -20, 25, 0],
          rotate: [0, 3, -4, 0],
          scale: [1, 1.03, 0.97, 1],
          borderRadius: [
            "52% 48% 62% 38% / 45% 55% 42% 58%",
            "40% 60% 50% 50% / 60% 40% 56% 44%",
            "58% 42% 44% 56% / 52% 48% 62% 38%",
            "52% 48% 62% 38% / 45% 55% 42% 58%",
          ],
        }}
        transition={transition(56)}
        className="absolute bottom-[-260px] left-[12%] h-[760px] w-[760px]"
        style={{
          backgroundColor: blob3,
          filter: "blur(120px)",
        }}
      />

      <motion.div
        animate={{
          x: [0, -20, 25, 0],
          y: [0, 18, -15, 0],
          scale: [1, 1.02, 0.98, 1],
          borderRadius: [
            "55% 45% 48% 52% / 60% 40% 55% 45%",
            "45% 55% 58% 42% / 44% 56% 42% 58%",
            "60% 40% 46% 54% / 52% 48% 60% 40%",
            "55% 45% 48% 52% / 60% 40% 55% 45%",
          ],
        }}
        transition={transition(66)}
        className="absolute left-[35%] top-[35%] h-[520px] w-[520px]"
        style={{
          backgroundColor: blob4,
          filter: "blur(95px)",
        }}
      />

      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(120,90,80,.18) .5px, transparent .5px)",
          backgroundSize: "8px 8px",
          mixBlendMode: "multiply",
        }}
      />
    </motion.div>
  );
}